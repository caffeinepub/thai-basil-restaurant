import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
import { Textarea } from "@/components/ui/textarea";
import { useSubmitReservation } from "@/hooks/useQueries";
import { CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Time slots ──────────────────────────────────────────────────────────────

function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let h = 12; h <= 22; h++) {
    const ampm = h < 12 ? "AM" : "PM";
    const displayH = h > 12 ? h - 12 : h;
    slots.push(`${displayH}:00 ${ampm}`);
    if (h < 22) slots.push(`${displayH}:30 ${ampm}`);
  }
  return slots;
}

const TIME_SLOTS = generateTimeSlots();

// ─── Component ───────────────────────────────────────────────────────────────

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  partySize: string;
  specialRequests: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  date: "",
  time: "",
  partySize: "2",
  specialRequests: "",
};

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [success, setSuccess] = useState(false);
  const submitReservation = useSubmitReservation();

  const today = new Date().toISOString().split("T")[0];

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleClose = () => {
    setForm(INITIAL_FORM);
    setSuccess(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.time) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      await submitReservation.mutateAsync({
        name: form.name.trim(),
        phone: form.phone.trim(),
        date: form.date,
        time: form.time,
        partySize: BigInt(form.partySize),
        specialRequests: form.specialRequests.trim(),
      });
      setSuccess(true);
    } catch {
      toast.error("Unable to submit reservation. Please try again or call us.");
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) handleClose();
      }}
    >
      <DialogContent
        data-ocid="reservation.modal"
        className="max-w-lg w-[95vw] bg-thai-walnut border border-thai-gold/25 text-thai-ivory max-h-[90vh] overflow-y-auto p-0"
      >
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-thai-gold/15">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-thai-crimson rounded-full" />
            <div>
              <DialogTitle className="font-display text-xl font-bold text-thai-ivory">
                Reserve a Table
              </DialogTitle>
              <DialogDescription className="text-thai-ivory/60 font-body text-sm mt-0.5">
                Thai Basil · Indiranagar, Bengaluru
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="px-6 pb-6 pt-5">
          {/* Success state */}
          {success ? (
            <div
              data-ocid="reservation.success_state"
              className="text-center py-8"
            >
              <CheckCircle size={48} className="text-thai-gold mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-thai-ivory mb-2">
                Reservation Confirmed!
              </h3>
              <p className="text-thai-ivory/70 font-body text-sm mb-6 leading-relaxed">
                Your table has been reserved for{" "}
                <strong className="text-thai-gold">{form.time}</strong> on{" "}
                <strong className="text-thai-gold">
                  {new Date(form.date).toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </strong>{" "}
                for <strong className="text-thai-gold">{form.partySize}</strong>{" "}
                guest
                {Number(form.partySize) > 1 ? "s" : ""}. We'll see you soon!
              </p>
              <Button
                onClick={handleClose}
                className="bg-thai-crimson hover:bg-thai-crimson-light text-thai-ivory border border-thai-gold/30"
              >
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <Label
                  htmlFor="res-name"
                  className="text-thai-ivory/80 font-body text-sm mb-1 block"
                >
                  Full Name <span className="text-thai-crimson">*</span>
                </Label>
                <Input
                  id="res-name"
                  data-ocid="reservation.name_input"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  required
                  className="bg-thai-walnut-mid border-thai-gold/30 text-thai-ivory placeholder:text-thai-ivory/30 focus:ring-thai-gold"
                />
              </div>

              {/* Phone */}
              <div>
                <Label
                  htmlFor="res-phone"
                  className="text-thai-ivory/80 font-body text-sm mb-1 block"
                >
                  Phone Number <span className="text-thai-crimson">*</span>
                </Label>
                <Input
                  id="res-phone"
                  data-ocid="reservation.phone_input"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                  className="bg-thai-walnut-mid border-thai-gold/30 text-thai-ivory placeholder:text-thai-ivory/30 focus:ring-thai-gold"
                />
              </div>

              {/* Date & Time row */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label
                    htmlFor="res-date"
                    className="text-thai-ivory/80 font-body text-sm mb-1 block"
                  >
                    Date <span className="text-thai-crimson">*</span>
                  </Label>
                  <Input
                    id="res-date"
                    data-ocid="reservation.date_input"
                    type="date"
                    value={form.date}
                    min={today}
                    onChange={(e) => updateField("date", e.target.value)}
                    required
                    className="bg-thai-walnut-mid border-thai-gold/30 text-thai-ivory focus:ring-thai-gold [color-scheme:dark]"
                  />
                </div>

                <div>
                  <Label className="text-thai-ivory/80 font-body text-sm mb-1 block">
                    Time <span className="text-thai-crimson">*</span>
                  </Label>
                  <Select
                    value={form.time}
                    onValueChange={(v) => updateField("time", v)}
                  >
                    <SelectTrigger
                      data-ocid="reservation.time_select"
                      className="bg-thai-walnut-mid border-thai-gold/30 text-thai-ivory focus:ring-thai-gold"
                    >
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent className="bg-thai-walnut border-thai-gold/25 text-thai-ivory max-h-48">
                      {TIME_SLOTS.map((slot) => (
                        <SelectItem
                          key={slot}
                          value={slot}
                          className="hover:bg-thai-walnut-mid focus:bg-thai-walnut-mid"
                        >
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Party size */}
              <div>
                <Label className="text-thai-ivory/80 font-body text-sm mb-1 block">
                  Party Size
                </Label>
                <Select
                  value={form.partySize}
                  onValueChange={(v) => updateField("partySize", v)}
                >
                  <SelectTrigger
                    data-ocid="reservation.party_size_select"
                    className="bg-thai-walnut-mid border-thai-gold/30 text-thai-ivory focus:ring-thai-gold"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-thai-walnut border-thai-gold/25 text-thai-ivory">
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                      <SelectItem
                        key={n}
                        value={String(n)}
                        className="hover:bg-thai-walnut-mid focus:bg-thai-walnut-mid"
                      >
                        {n} {n === 1 ? "person" : "people"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Special requests */}
              <div>
                <Label
                  htmlFor="res-requests"
                  className="text-thai-ivory/80 font-body text-sm mb-1 block"
                >
                  Special Requests
                </Label>
                <Textarea
                  id="res-requests"
                  data-ocid="reservation.requests_textarea"
                  value={form.specialRequests}
                  onChange={(e) =>
                    updateField("specialRequests", e.target.value)
                  }
                  placeholder="Allergies, special occasions, seating preferences..."
                  rows={2}
                  className="bg-thai-walnut-mid border-thai-gold/30 text-thai-ivory placeholder:text-thai-ivory/30 focus:ring-thai-gold resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  data-ocid="reservation.cancel_button"
                  onClick={handleClose}
                  className="flex-1 border-thai-gold/30 text-thai-ivory/70 hover:text-thai-ivory bg-transparent hover:bg-thai-walnut-mid"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  data-ocid="reservation.submit_button"
                  disabled={submitReservation.isPending}
                  className="flex-1 bg-thai-crimson hover:bg-thai-crimson-light text-thai-ivory border border-thai-gold/30 font-semibold"
                >
                  {submitReservation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Reserving...
                    </>
                  ) : (
                    "Confirm Reservation"
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
