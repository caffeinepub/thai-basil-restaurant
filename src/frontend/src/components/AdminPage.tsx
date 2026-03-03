import type { MenuItem, Reservation } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useMenuItems } from "@/hooks/useQueries";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ChefHat,
  ImageIcon,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Tag,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Constants ────────────────────────────────────────────────────────────────

const DEFAULT_CATEGORIES = [
  "Starters",
  "Soups",
  "Main Course",
  "Rice & Noodles",
  "Desserts",
  "Beverages",
];

const LS_EXTENDED = "thai_basil_extended_data";
const LS_CUSTOM_CATEGORIES = "thai_basil_custom_categories";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ExtendedDishData {
  imageUrl?: string;
  offer?: string;
  hidden?: boolean;
}

type ExtendedMap = Record<string, ExtendedDishData>;

// ─── LocalStorage helpers ─────────────────────────────────────────────────────

function loadExtended(): ExtendedMap {
  try {
    return JSON.parse(localStorage.getItem(LS_EXTENDED) ?? "{}") as ExtendedMap;
  } catch {
    return {};
  }
}

function saveExtended(map: ExtendedMap) {
  localStorage.setItem(LS_EXTENDED, JSON.stringify(map));
}

function loadCustomCategories(): string[] {
  try {
    return JSON.parse(
      localStorage.getItem(LS_CUSTOM_CATEGORIES) ?? "[]",
    ) as string[];
  } catch {
    return [];
  }
}

function saveCustomCategories(cats: string[]) {
  localStorage.setItem(LS_CUSTOM_CATEGORIES, JSON.stringify(cats));
}

// ─── Dish Form Modal ──────────────────────────────────────────────────────────

interface DishFormData {
  name: string;
  description: string;
  category: string;
  price: string;
  imageBase64: string;
  offer: string;
  isPopular: boolean;
}

const EMPTY_FORM: DishFormData = {
  name: "",
  description: "",
  category: "Starters",
  price: "",
  imageBase64: "",
  offer: "",
  isPopular: false,
};

interface DishModalProps {
  open: boolean;
  onClose: () => void;
  editItem?: MenuItem | null;
  allCategories: string[];
  onSaved: () => void;
}

function DishModal({
  open,
  onClose,
  editItem,
  allCategories,
  onSaved,
}: DishModalProps) {
  const { actor } = useActor();
  const [form, setForm] = useState<DishFormData>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  // Populate form when editing
  useEffect(() => {
    if (editItem) {
      const ext = loadExtended();
      const extData = ext[String(editItem.id)] ?? {};
      setForm({
        name: editItem.name,
        description: editItem.description,
        category: editItem.category,
        price: String(editItem.price),
        imageBase64: extData.imageUrl ?? "",
        offer: extData.offer ?? "",
        isPopular: editItem.isPopular,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editItem]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm((prev) => ({
        ...prev,
        imageBase64: (ev.target?.result as string) ?? "",
      }));
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setForm((prev) => ({ ...prev, imageBase64: "" }));
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleSave = async () => {
    if (!actor) {
      toast.error("Not connected to backend");
      return;
    }
    if (!form.name.trim()) {
      toast.error("Dish name is required");
      return;
    }
    if (!form.description.trim()) {
      toast.error("Description is required");
      return;
    }
    const priceNum = Number.parseFloat(form.price);
    if (Number.isNaN(priceNum) || priceNum <= 0) {
      toast.error("Enter a valid price");
      return;
    }

    setSaving(true);
    try {
      if (editItem) {
        // UPDATE existing
        await actor.updateMenuItem(
          editItem.id,
          form.name.trim(),
          form.description.trim(),
          priceNum,
          form.category,
        );
        // Mark popular if needed
        if (form.isPopular && !editItem.isPopular) {
          await actor.markAsPopular(editItem.id);
        }

        // Update extended data
        const ext = loadExtended();
        ext[String(editItem.id)] = {
          ...(ext[String(editItem.id)] ?? {}),
          imageUrl: form.imageBase64 || undefined,
          offer: form.offer.trim() || undefined,
        };
        saveExtended(ext);

        toast.success(`"${form.name}" updated successfully`);
      } else {
        // ADD new
        await actor.addMenuItem(
          form.name.trim(),
          form.description.trim(),
          priceNum,
          form.category,
        );

        // Refetch to find the new item (highest id)
        await queryClient.invalidateQueries({ queryKey: ["menuItems"] });
        const freshItems = (await actor.getMenuItems()) as MenuItem[];
        if (freshItems.length > 0) {
          const newest = freshItems.reduce((a, b) => (a.id > b.id ? a : b));
          // Mark popular if needed
          if (form.isPopular) {
            await actor.markAsPopular(newest.id);
          }
          // Store extended data
          const ext = loadExtended();
          ext[String(newest.id)] = {
            imageUrl: form.imageBase64 || undefined,
            offer: form.offer.trim() || undefined,
          };
          saveExtended(ext);
        }

        toast.success(`"${form.name}" added to menu`);
      }

      await queryClient.invalidateQueries({ queryKey: ["menuItems"] });
      onSaved();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save dish. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        data-ocid="admin.dish_modal"
        className="max-w-lg max-h-[90vh] overflow-y-auto bg-card border-thai-gold/20"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground text-lg">
            {editItem ? "Edit Dish" : "Add New Dish"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Name */}
          <div className="space-y-1.5">
            <Label
              htmlFor="dish-name"
              className="font-body font-semibold text-sm"
            >
              Dish Name <span className="text-thai-crimson">*</span>
            </Label>
            <Input
              id="dish-name"
              data-ocid="admin.dish_name.input"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Pad Thai Noodles"
              className="border-border focus:border-thai-gold"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label
              htmlFor="dish-desc"
              className="font-body font-semibold text-sm"
            >
              Description <span className="text-thai-crimson">*</span>
            </Label>
            <Textarea
              id="dish-desc"
              data-ocid="admin.dish_description.textarea"
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
              placeholder="Describe the dish..."
              rows={3}
              className="border-border focus:border-thai-gold resize-none"
            />
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <Label className="font-body font-semibold text-sm">
              Category <span className="text-thai-crimson">*</span>
            </Label>
            <Select
              value={form.category}
              onValueChange={(v) => setForm((p) => ({ ...p, category: v }))}
            >
              <SelectTrigger
                data-ocid="admin.dish_category.select"
                className="border-border focus:border-thai-gold"
              >
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {allCategories
                  .filter((c) => c !== "All")
                  .map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          {/* Price */}
          <div className="space-y-1.5">
            <Label
              htmlFor="dish-price"
              className="font-body font-semibold text-sm"
            >
              Price (₹) <span className="text-thai-crimson">*</span>
            </Label>
            <Input
              id="dish-price"
              data-ocid="admin.dish_price.input"
              type="number"
              min="0"
              value={form.price}
              onChange={(e) =>
                setForm((p) => ({ ...p, price: e.target.value }))
              }
              placeholder="e.g. 380"
              className="border-border focus:border-thai-gold"
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-1.5">
            <Label className="font-body font-semibold text-sm">
              Dish Image (optional, max 2 MB)
            </Label>
            {form.imageBase64 ? (
              <div className="relative rounded-md overflow-hidden border border-border aspect-video bg-muted">
                <img
                  src={form.imageBase64}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={clearImage}
                  className="absolute top-2 right-2 bg-thai-charcoal/70 text-thai-ivory rounded-full p-1 hover:bg-thai-crimson transition-colors"
                  aria-label="Remove image"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <label
                data-ocid="admin.dish_image.upload_button"
                className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border rounded-md py-6 cursor-pointer hover:border-thai-gold/50 hover:bg-muted/40 transition-colors"
              >
                <ImageIcon size={24} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground font-body">
                  Click to upload image
                </span>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Offer */}
          <div className="space-y-1.5">
            <Label
              htmlFor="dish-offer"
              className="font-body font-semibold text-sm"
            >
              Offer / Promo (optional)
            </Label>
            <Input
              id="dish-offer"
              data-ocid="admin.dish_offer.input"
              value={form.offer}
              onChange={(e) =>
                setForm((p) => ({ ...p, offer: e.target.value }))
              }
              placeholder="e.g. 20% off today, Buy 1 Get 1"
              className="border-border focus:border-thai-gold"
            />
          </div>

          {/* Popular toggle */}
          <div className="flex items-center justify-between rounded-md border border-border p-3 bg-muted/30">
            <div>
              <p className="font-body font-semibold text-sm text-foreground">
                Mark as Popular
              </p>
              <p className="text-xs text-muted-foreground font-body">
                Shows "Customer Favorite" badge
              </p>
            </div>
            <Switch
              data-ocid="admin.dish_popular.switch"
              checked={form.isPopular}
              onCheckedChange={(v) => setForm((p) => ({ ...p, isPopular: v }))}
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            data-ocid="admin.dish_modal.cancel_button"
            variant="outline"
            onClick={onClose}
            disabled={saving}
            className="border-border"
          >
            Cancel
          </Button>
          <Button
            data-ocid="admin.dish_modal.save_button"
            onClick={handleSave}
            disabled={saving}
            className="bg-thai-crimson hover:bg-thai-crimson-light text-thai-ivory font-body font-semibold"
          >
            {saving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving…
              </>
            ) : editItem ? (
              "Save Changes"
            ) : (
              "Add Dish"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Category Manager ─────────────────────────────────────────────────────────

interface CategoryManagerProps {
  customCategories: string[];
  onUpdate: (cats: string[]) => void;
}

function CategoryManager({ customCategories, onUpdate }: CategoryManagerProps) {
  const [newCat, setNewCat] = useState("");

  const handleAdd = () => {
    const trimmed = newCat.trim();
    if (!trimmed) return;
    if (
      DEFAULT_CATEGORIES.map((c) => c.toLowerCase()).includes(
        trimmed.toLowerCase(),
      ) ||
      customCategories
        .map((c) => c.toLowerCase())
        .includes(trimmed.toLowerCase())
    ) {
      toast.error("Category already exists");
      return;
    }
    const updated = [...customCategories, trimmed];
    saveCustomCategories(updated);
    onUpdate(updated);
    setNewCat("");
    toast.success(`Category "${trimmed}" added`);
  };

  const handleDelete = (cat: string) => {
    const updated = customCategories.filter((c) => c !== cat);
    saveCustomCategories(updated);
    onUpdate(updated);
    toast.success(`Category "${cat}" removed`);
  };

  return (
    <div className="rounded-lg border border-thai-gold/20 bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Tag size={16} className="text-thai-gold" />
        <h3 className="font-display font-bold text-foreground text-sm uppercase tracking-wider">
          Category Manager
        </h3>
      </div>

      {/* Default categories (read-only) */}
      <p className="text-xs text-muted-foreground font-body mb-2">
        Default categories (cannot be deleted)
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {DEFAULT_CATEGORIES.map((cat) => (
          <Badge
            key={cat}
            variant="secondary"
            className="font-body text-xs bg-muted text-muted-foreground"
          >
            {cat}
          </Badge>
        ))}
      </div>

      {/* Custom categories */}
      {customCategories.length > 0 && (
        <>
          <p className="text-xs text-muted-foreground font-body mb-2">
            Custom categories
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {customCategories.map((cat) => (
              <div
                key={cat}
                className="flex items-center gap-1 bg-thai-gold/10 border border-thai-gold/30 rounded-full px-3 py-1"
              >
                <span className="text-xs font-body text-foreground">{cat}</span>
                <button
                  type="button"
                  data-ocid="admin.category.delete_button"
                  onClick={() => handleDelete(cat)}
                  className="text-muted-foreground hover:text-thai-crimson transition-colors ml-1"
                  aria-label={`Delete ${cat}`}
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Add new */}
      <div className="flex gap-2">
        <Input
          data-ocid="admin.new_category.input"
          value={newCat}
          onChange={(e) => setNewCat(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="New category name…"
          className="border-border focus:border-thai-gold flex-1 text-sm"
        />
        <Button
          data-ocid="admin.add_category.button"
          onClick={handleAdd}
          size="sm"
          className="bg-thai-gold-deep hover:bg-thai-gold text-thai-charcoal font-body font-semibold"
        >
          <Plus size={14} className="mr-1" />
          Add
        </Button>
      </div>
    </div>
  );
}

// ─── Menu Management Tab ──────────────────────────────────────────────────────

interface MenuManagementProps {
  allCategories: string[];
  customCategories: string[];
  onCategoriesUpdate: (cats: string[]) => void;
}

function MenuManagement({
  allCategories,
  customCategories,
  onCategoriesUpdate,
}: MenuManagementProps) {
  const { data: menuItems, isLoading, refetch } = useMenuItems();
  const [extMap, setExtMap] = useState<ExtendedMap>(loadExtended);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const { actor } = useActor();

  const refreshExt = useCallback(() => setExtMap(loadExtended()), []);

  const items = menuItems ?? [];

  const handleEdit = (item: MenuItem) => {
    setEditItem(item);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setEditItem(null);
    setModalOpen(true);
  };

  const handleDelete = (item: MenuItem) => {
    // Backend has no delete — mark as hidden in localStorage
    const ext = loadExtended();
    ext[String(item.id)] = { ...(ext[String(item.id)] ?? {}), hidden: true };
    saveExtended(ext);
    setExtMap(loadExtended());
    toast.info(
      `"${item.name}" hidden from menu. Delete is not yet supported by the backend.`,
    );
  };

  const handleMarkPopular = async (item: MenuItem) => {
    if (!actor) return;
    try {
      await actor.markAsPopular(item.id);
      await refetch();
      toast.success(`"${item.name}" marked as popular`);
    } catch {
      toast.error("Failed to mark as popular");
    }
  };

  const visibleItems = items.filter((item) => !extMap[String(item.id)]?.hidden);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-foreground text-xl">
            Menu Management
          </h2>
          <p className="text-sm text-muted-foreground font-body mt-0.5">
            {visibleItems.length} dish{visibleItems.length !== 1 ? "es" : ""} •
            manage your menu items
          </p>
        </div>
        <Button
          data-ocid="admin.add_dish.open_modal_button"
          onClick={handleAdd}
          className="bg-thai-crimson hover:bg-thai-crimson-light text-thai-ivory font-body font-semibold"
        >
          <Plus size={16} className="mr-1.5" />
          Add Dish
        </Button>
      </div>

      {/* Menu table */}
      {isLoading ? (
        <div
          data-ocid="admin.menu.loading_state"
          className="flex items-center justify-center py-16 text-muted-foreground"
        >
          <Loader2 className="animate-spin mr-2" size={20} />
          <span className="font-body">Loading menu…</span>
        </div>
      ) : visibleItems.length === 0 ? (
        <div
          data-ocid="admin.menu.empty_state"
          className="text-center py-16 rounded-lg border border-dashed border-border"
        >
          <UtensilsCrossed
            size={36}
            className="text-muted-foreground mx-auto mb-3"
          />
          <p className="text-muted-foreground font-body">
            No menu items yet. Add your first dish!
          </p>
        </div>
      ) : (
        <div className="rounded-lg border border-thai-gold/15 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider w-16">
                  Image
                </TableHead>
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider">
                  Dish
                </TableHead>
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider hidden md:table-cell">
                  Category
                </TableHead>
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider">
                  Price
                </TableHead>
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">
                  Offer / Status
                </TableHead>
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleItems.map((item, idx) => {
                const ext = extMap[String(item.id)] ?? {};
                return (
                  <TableRow
                    key={Number(item.id)}
                    data-ocid={`admin.menu.item.${idx + 1}`}
                    className="hover:bg-muted/20 transition-colors"
                  >
                    {/* Thumbnail */}
                    <TableCell className="py-2.5">
                      <div className="w-12 h-12 rounded-md overflow-hidden bg-muted flex items-center justify-center flex-shrink-0">
                        {ext.imageUrl ? (
                          <img
                            src={ext.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon
                            size={18}
                            className="text-muted-foreground"
                          />
                        )}
                      </div>
                    </TableCell>

                    {/* Name + description */}
                    <TableCell className="py-2.5">
                      <p className="font-display font-bold text-sm text-foreground leading-tight">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground font-body line-clamp-1 mt-0.5 max-w-[200px]">
                        {item.description}
                      </p>
                      {item.isPopular && (
                        <Badge className="mt-1 bg-thai-crimson/10 text-thai-crimson border border-thai-crimson/20 text-[10px] font-body font-semibold px-1.5 py-0">
                          ★ Popular
                        </Badge>
                      )}
                    </TableCell>

                    {/* Category */}
                    <TableCell className="py-2.5 hidden md:table-cell">
                      <Badge
                        variant="secondary"
                        className="font-body text-xs bg-thai-gold/10 text-thai-charcoal border-thai-gold/20"
                      >
                        {item.category}
                      </Badge>
                    </TableCell>

                    {/* Price */}
                    <TableCell className="py-2.5">
                      <span className="font-display font-bold text-thai-crimson text-base">
                        ₹{item.price}
                      </span>
                    </TableCell>

                    {/* Offer */}
                    <TableCell className="py-2.5 hidden lg:table-cell">
                      {ext.offer ? (
                        <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200 font-body text-xs">
                          {ext.offer}
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground font-body">
                          —
                        </span>
                      )}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="py-2.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {!item.isPopular && (
                          <Button
                            size="sm"
                            variant="ghost"
                            data-ocid={`admin.menu.popular_button.${idx + 1}`}
                            onClick={() => handleMarkPopular(item)}
                            className="h-8 w-8 p-0 text-thai-gold hover:text-thai-gold-deep hover:bg-thai-gold/10"
                            title="Mark as popular"
                          >
                            ★
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          data-ocid={`admin.menu.edit_button.${idx + 1}`}
                          onClick={() => handleEdit(item)}
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-thai-crimson hover:bg-thai-crimson/10"
                          title="Edit dish"
                        >
                          <Pencil size={14} />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          data-ocid={`admin.menu.delete_button.${idx + 1}`}
                          onClick={() => handleDelete(item)}
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          title="Hide dish"
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Category Manager */}
      <CategoryManager
        customCategories={customCategories}
        onUpdate={onCategoriesUpdate}
      />

      {/* Dish Add/Edit Modal */}
      <DishModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditItem(null);
        }}
        editItem={editItem}
        allCategories={allCategories}
        onSaved={refreshExt}
      />
    </div>
  );
}

// ─── Reservations Tab ─────────────────────────────────────────────────────────

function ReservationsTab() {
  const { actor, isFetching } = useActor();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!actor || isFetching) return;
    setLoading(true);
    setError(null);
    actor
      .getAllReservations()
      .then((data) => {
        setReservations(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        const msg =
          err instanceof Error ? err.message : "Failed to load reservations";
        setError(
          msg.toLowerCase().includes("access")
            ? "Access denied — only the canister owner can view reservations."
            : msg,
        );
        setLoading(false);
      });
  }, [actor, isFetching]);

  const formatDate = (ns: bigint) => {
    try {
      return new Date(Number(ns / BigInt(1_000_000))).toLocaleDateString(
        "en-IN",
        { day: "numeric", month: "short", year: "numeric" },
      );
    } catch {
      return "—";
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display font-bold text-foreground text-xl">
          Reservations
        </h2>
        <p className="text-sm text-muted-foreground font-body mt-0.5">
          All upcoming & past table reservations
        </p>
      </div>

      {loading && (
        <div
          data-ocid="admin.reservations.loading_state"
          className="flex items-center justify-center py-16 text-muted-foreground"
        >
          <Loader2 className="animate-spin mr-2" size={20} />
          <span className="font-body">Loading reservations…</span>
        </div>
      )}

      {error && (
        <div
          data-ocid="admin.reservations.error_state"
          className="rounded-lg border border-destructive/20 bg-destructive/5 p-6 text-center"
        >
          <p className="text-destructive font-body text-sm">{error}</p>
        </div>
      )}

      {!loading && !error && reservations.length === 0 && (
        <div
          data-ocid="admin.reservations.empty_state"
          className="text-center py-16 rounded-lg border border-dashed border-border"
        >
          <p className="text-muted-foreground font-body">
            No reservations found.
          </p>
        </div>
      )}

      {!loading && !error && reservations.length > 0 && (
        <div className="rounded-lg border border-thai-gold/15 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider">
                  Guest
                </TableHead>
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider hidden sm:table-cell">
                  Phone
                </TableHead>
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider">
                  Date & Time
                </TableHead>
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider hidden md:table-cell">
                  Party
                </TableHead>
                <TableHead className="font-body font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">
                  Note
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reservations.map((res, idx) => (
                <TableRow
                  key={`${res.name}-${res.date}-${res.time}`}
                  data-ocid={`admin.reservations.item.${idx + 1}`}
                  className="hover:bg-muted/20 transition-colors"
                >
                  <TableCell className="py-3 font-body font-semibold text-sm text-foreground">
                    {res.name}
                  </TableCell>
                  <TableCell className="py-3 font-body text-sm text-muted-foreground hidden sm:table-cell">
                    {res.phone}
                  </TableCell>
                  <TableCell className="py-3">
                    <p className="font-body text-sm text-foreground font-semibold">
                      {res.date}
                    </p>
                    <p className="text-xs text-muted-foreground font-body">
                      {res.time}
                    </p>
                  </TableCell>
                  <TableCell className="py-3 font-body text-sm text-foreground hidden md:table-cell">
                    {Number(res.partySize)} guests
                  </TableCell>
                  <TableCell className="py-3 font-body text-sm text-muted-foreground hidden lg:table-cell max-w-[200px]">
                    <p className="line-clamp-1">{res.specialRequests || "—"}</p>
                    <p className="text-xs text-muted-foreground/60 mt-0.5">
                      Booked {formatDate(res.timestamp)}
                    </p>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

// ─── Login Gate ───────────────────────────────────────────────────────────────

interface LoginGateProps {
  onBack: () => void;
}

function LoginGate({ onBack }: LoginGateProps) {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="min-h-screen bg-thai-walnut flex items-center justify-center p-4">
      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            oklch(0.76 0.13 82) 0px,
            oklch(0.76 0.13 82) 1px,
            transparent 1px,
            transparent 40px
          )`,
        }}
      />

      <div className="relative z-10 w-full max-w-sm">
        <div className="bg-card rounded-2xl shadow-warm border border-thai-gold/20 p-8 text-center">
          {/* Logo */}
          <div className="mb-6">
            <img
              src="/assets/generated/thai-basil-logo-transparent.dim_400x200.png"
              alt="Thai Basil"
              className="h-14 w-auto object-contain mx-auto"
            />
          </div>

          {/* Gold divider */}
          <div className="gold-divider mb-6" />

          <div className="flex items-center justify-center gap-2 mb-2">
            <ChefHat size={18} className="text-thai-gold" />
            <h1 className="font-display font-bold text-foreground text-xl">
              Admin Panel
            </h1>
          </div>
          <p className="text-muted-foreground font-body text-sm mb-8">
            Sign in with Internet Identity to manage the Thai Basil menu &
            reservations.
          </p>

          <Button
            data-ocid="admin.login.primary_button"
            onClick={login}
            disabled={isLoggingIn}
            className="w-full bg-thai-crimson hover:bg-thai-crimson-light text-thai-ivory font-body font-semibold text-sm h-11 mb-4"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Logging in…
              </>
            ) : (
              "Login with Internet Identity"
            )}
          </Button>

          <button
            type="button"
            data-ocid="admin.back.link"
            onClick={onBack}
            className="text-sm text-muted-foreground hover:text-thai-gold font-body transition-colors flex items-center gap-1.5 mx-auto"
          >
            <ArrowLeft size={14} />
            Back to website
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main AdminPage ───────────────────────────────────────────────────────────

interface AdminPageProps {
  onBack: () => void;
}

export function AdminPage({ onBack }: AdminPageProps) {
  const { identity, clear, isInitializing } = useInternetIdentity();
  const [customCategories, setCustomCategories] =
    useState<string[]>(loadCustomCategories);

  const allCategories = ["All", ...DEFAULT_CATEGORIES, ...customCategories];

  // Not logged in — show gate
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-thai-walnut flex items-center justify-center">
        <Loader2 className="animate-spin text-thai-gold" size={32} />
      </div>
    );
  }

  if (!identity) {
    return <LoginGate onBack={onBack} />;
  }

  // Logged in — show dashboard
  const principalShort = `${identity.getPrincipal().toString().slice(0, 12)}…`;

  return (
    <div className="min-h-screen bg-background">
      {/* Admin top bar */}
      <header className="sticky top-0 z-50 bg-thai-walnut border-b border-thai-gold/20 shadow-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">
          {/* Left: logo + label */}
          <div className="flex items-center gap-3">
            <img
              src="/assets/generated/thai-basil-logo-transparent.dim_400x200.png"
              alt="Thai Basil"
              className="h-8 w-auto object-contain brightness-150"
            />
            <div className="hidden sm:flex items-center gap-1.5">
              <div className="w-px h-5 bg-thai-gold/30" />
              <span className="text-xs font-body font-semibold text-thai-gold/80 uppercase tracking-widest">
                Admin
              </span>
            </div>
          </div>

          {/* Right: identity + actions */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-thai-ivory/50 font-body hidden sm:block">
              {principalShort}
            </span>
            <Button
              size="sm"
              variant="ghost"
              data-ocid="admin.back_to_site.button"
              onClick={onBack}
              className="text-thai-ivory/70 hover:text-thai-ivory hover:bg-white/10 font-body text-xs gap-1.5 h-8"
            >
              <ArrowLeft size={13} />
              Site
            </Button>
            <Button
              size="sm"
              variant="ghost"
              data-ocid="admin.logout.button"
              onClick={clear}
              className="text-thai-ivory/70 hover:text-thai-ivory hover:bg-white/10 font-body text-xs gap-1.5 h-8"
            >
              <LogOut size={13} />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="menu" className="space-y-6">
          <TabsList
            data-ocid="admin.dashboard.tab"
            className="bg-muted/60 border border-border h-10"
          >
            <TabsTrigger
              value="menu"
              data-ocid="admin.menu.tab"
              className="font-body font-medium text-sm data-[state=active]:bg-thai-crimson data-[state=active]:text-thai-ivory"
            >
              <UtensilsCrossed size={14} className="mr-1.5" />
              Menu
            </TabsTrigger>
            <TabsTrigger
              value="reservations"
              data-ocid="admin.reservations.tab"
              className="font-body font-medium text-sm data-[state=active]:bg-thai-crimson data-[state=active]:text-thai-ivory"
            >
              <ChefHat size={14} className="mr-1.5" />
              Reservations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="menu">
            <MenuManagement
              allCategories={allCategories}
              customCategories={customCategories}
              onCategoriesUpdate={setCustomCategories}
            />
          </TabsContent>

          <TabsContent value="reservations">
            <ReservationsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
