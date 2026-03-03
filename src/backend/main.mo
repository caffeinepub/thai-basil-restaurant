import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type MenuItem = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    isPopular : Bool;
  };

  type Reservation = {
    name : Text;
    phone : Text;
    date : Text;
    time : Text;
    partySize : Nat;
    specialRequests : Text;
    timestamp : Time.Time;
  };

  type Review = {
    name : Text;
    rating : Nat;
    comment : Text;
    date : Time.Time;
  };

  var nextMenuItemId = 0;

  let menuItems = List.empty<MenuItem>();
  let reservations = List.empty<Reservation>();
  let reviews = List.empty<Review>();

  let adminPrincipal = Principal.fromText("2vxsx-fae");

  public query ({ caller }) func getMenuItems() : async [MenuItem] {
    menuItems.toArray();
  };

  public query ({ caller }) func getPopularItems() : async [MenuItem] {
    menuItems.toArray().filter(
      func(item) {
        item.isPopular;
      }
    );
  };

  public query ({ caller }) func getMenuItemsByCategory(category : Text) : async [MenuItem] {
    menuItems.toArray().filter(
      func(item) {
        Text.equal(item.category, category);
      }
    );
  };

  public shared ({ caller }) func addMenuItem(name : Text, description : Text, price : Float, category : Text) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized. Only admin can add menu items.") };

    let newItem : MenuItem = {
      id = nextMenuItemId;
      name;
      description;
      price;
      category;
      isPopular = false;
    };

    menuItems.add(newItem);
    nextMenuItemId += 1;
  };

  public shared ({ caller }) func updateMenuItem(id : Nat, name : Text, description : Text, price : Float, category : Text) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized. Only admin can update menu items.") };

    let updatedMenuItems = menuItems.map<MenuItem, MenuItem>(
      func(item) {
        if (item.id == id) {
          {
            id;
            name;
            description;
            price;
            category;
            isPopular = item.isPopular;
          };
        } else {
          item;
        };
      }
    );

    menuItems.clear();
    menuItems.addAll(updatedMenuItems.values());
  };

  public shared ({ caller }) func markAsPopular(id : Nat) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized. Only admin can mark items as popular.") };

    let updatedMenuItems = menuItems.map<MenuItem, MenuItem>(
      func(item) {
        if (item.id == id) {
          {
            id = item.id;
            name = item.name;
            description = item.description;
            price = item.price;
            category = item.category;
            isPopular = true;
          };
        } else {
          item;
        };
      }
    );

    menuItems.clear();
    menuItems.addAll(updatedMenuItems.values());
  };

  public shared ({ caller }) func submitReservation(name : Text, phone : Text, date : Text, time : Text, partySize : Nat, specialRequests : Text) : async () {
    let newReservation : Reservation = {
      name;
      phone;
      date;
      time;
      partySize;
      specialRequests;
      timestamp = Time.now();
    };

    reservations.add(newReservation);
  };

  public shared ({ caller }) func submitReview(name : Text, rating : Nat, comment : Text) : async () {
    if (rating < 1 or rating > 5) { Runtime.trap("Rating must be between 1 and 5") };

    let newReview : Review = {
      name;
      rating;
      comment;
      date = Time.now();
    };

    reviews.add(newReview);
  };

  public query ({ caller }) func getAllReservations() : async [Reservation] {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized. Only admin can view all reservations.") };
    reservations.toArray();
  };

  public query ({ caller }) func getReviews() : async [Review] {
    reviews.toArray();
  };

  public query ({ caller }) func getTodaysReservations(date : Text) : async [Reservation] {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized. Only admin can view reservations.") };
    reservations.toArray().filter(
      func(reservation) {
        Text.equal(reservation.date, date);
      }
    );
  };

  func isAdmin(caller : Principal) : Bool {
    Principal.equal(caller, adminPrincipal);
  };
};
