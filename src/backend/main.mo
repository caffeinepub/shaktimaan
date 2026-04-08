import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type ServiceCategory = {
    id : Nat;
    nameEn : Text;
    nameHi : Text;
    icon : Text;
    pathType : Text; // "home" or "business"
  };

  public type Service = {
    id : Nat;
    categoryId : Nat;
    nameEn : Text;
    nameHi : Text;
    price : Text;
    pathType : Text;
  };

  public type Booking = {
    id : Nat;
    bookingType : Text;
    customerName : Text;
    phone : Text;
    serviceId : Nat;
    scheduledDate : Text;
    location : Text;
    status : Text;
    workersNeeded : Nat;
    createdAt : Int;
  };

  public type Worker = {
    id : Nat;
    nameEn : Text;
    nameHi : Text;
    role : Text;
    rating : Float;
    available : Bool;
  };

  public type Testimonial = {
    id : Nat;
    authorName : Text;
    reviewText : Text;
    rating : Nat;
    pathType : Text;
  };

  module Testimonial {
    public func compare(t1 : Testimonial, t2 : Testimonial) : Order.Order {
      Nat.compare(t1.id, t2.id);
    };
  };

  module ServiceCategory {
    public func compare(c1 : ServiceCategory, c2 : ServiceCategory) : Order.Order {
      Nat.compare(c1.id, c2.id);
    };
  };

  module Worker {
    public func compare(w1 : Worker, w2 : Worker) : Order.Order {
      Nat.compare(w1.id, w2.id);
    };
  };

  module Service {
    public func compareByCategory(s1 : Service, s2 : Service) : Order.Order {
      switch (Nat.compare(s1.categoryId, s2.categoryId)) {
        case (#equal) { Nat.compare(s1.id, s2.id) };
        case (other) { other };
      };
    };
  };

  module Booking {
    public func compareByDate(b1 : Booking, b2 : Booking) : Order.Order {
      switch (Int.compare(b1.createdAt, b2.createdAt)) {
        case (#equal) { Nat.compare(b1.id, b2.id) };
        case (other) { other };
      };
    };
  };

  public type UserProfile = {
    name : Text;
  };

  // State
  let serviceCategories = Map.empty<Nat, ServiceCategory>();
  let services = Map.empty<Nat, Service>();
  let bookings = Map.empty<Nat, Booking>();
  let workers = Map.empty<Nat, Worker>();
  let testimonials = Map.empty<Nat, Testimonial>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var serviceCategoryId = 0;
  var serviceId = 0;
  var bookingId = 0;
  var workerId = 0;
  var testimonialId = 0;
  var isSeeded = false;

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Initialize data on first call
  public shared ({ caller }) func initialize() : async () {
    if (isSeeded) { return };
    seedServiceCategories();
    seedServices();
    seedWorkers();
    isSeeded := true;
  };

  func seedServiceCategories() {
    let categories = [
      (
        serviceCategoryId,
        {
          id = serviceCategoryId;
          nameEn = "Cleaning";
          nameHi = "सफाई";
          icon = "cleaning_icon";
          pathType = "home";
        },
      ),
    ];
    categories.forEach(
      func((id, category)) {
        serviceCategories.add(id, category);
        serviceCategoryId += 1;
      }
    );
  };

  func seedServices() {
    let serviceList = [
      (
        serviceId,
        {
          id = serviceId;
          categoryId = 0;
          nameEn = "House Cleaning";
          nameHi = "घर की सफाई";
          price = "1000₹";
          pathType = "home";
        },
      ),
    ];
    serviceList.forEach(
      func((id, service)) {
        services.add(id, service);
        serviceId += 1;
      }
    );
  };

  func seedWorkers() {
    let workerList = [
      (
        workerId,
        {
          id = workerId;
          nameEn = "Suresh Kumar";
          nameHi = "सुरेश कुमार";
          role = "Cleaner";
          rating = 4.5;
          available = true;
        },
      ),
    ];
    workerList.forEach(
      func((id, worker)) {
        workers.add(id, worker);
        workerId += 1;
      }
    );
  };

  // Service Categories
  public shared ({ caller }) func createOrUpdateServiceCategory(category : ServiceCategory) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create or update service categories");
    };
    if (category.id == 0) {
      serviceCategories.add(
        serviceCategoryId,
        {
          category with
          id = serviceCategoryId;
        },
      );
      serviceCategoryId += 1;
    } else {
      serviceCategories.add(category.id, category);
    };
  };

  public shared ({ caller }) func deleteServiceCategory(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete service categories");
    };
    if (not serviceCategories.containsKey(id)) {
      Runtime.trap("Service category does not exist. ");
    };
    serviceCategories.remove(id);
  };

  public query ({ caller }) func getServiceCategories() : async [ServiceCategory] {
    serviceCategories.values().toArray().sort();
  };

  public query ({ caller }) func getServiceCategoriesByType(pathType : Text) : async [ServiceCategory] {
    let iter = serviceCategories.values().filter(func(category) { category.pathType == pathType });
    iter.toArray().sort();
  };

  // Services
  public shared ({ caller }) func createOrUpdateService(service : Service) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create or update services");
    };
    if (service.id == 0) {
      services.add(
        serviceId,
        {
          service with
          id = serviceId;
        },
      );
      serviceId += 1;
    } else {
      services.add(service.id, service);
    };
  };

  public shared ({ caller }) func deleteService(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete services");
    };
    if (not services.containsKey(id)) {
      Runtime.trap("Service does not exist. ");
    };
    services.remove(id);
  };

  public query ({ caller }) func getServices() : async [Service] {
    services.values().toArray().sort(Service.compareByCategory);
  };

  public query ({ caller }) func getServicesByCategory(categoryId : Nat) : async [Service] {
    let iter = services.values().filter(func(service) { service.categoryId == categoryId });
    iter.toArray().sort(Service.compareByCategory);
  };

  // Bookings
  public shared ({ caller }) func createBooking(booking : Booking) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create bookings");
    };
    let newBooking = {
      booking with
      id = bookingId;
      createdAt = Int.abs(Time.now());
    };
    bookings.add(bookingId, newBooking);
    bookingId += 1;
  };

  public shared ({ caller }) func updateBooking(booking : Booking) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update bookings");
    };
    if (not bookings.containsKey(booking.id)) {
      Runtime.trap("Booking does not exist. ");
    };
    bookings.add(booking.id, booking);
  };

  public shared ({ caller }) func deleteBooking(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete bookings");
    };
    if (not bookings.containsKey(id)) {
      Runtime.trap("Booking does not exist. ");
    };
    bookings.remove(id);
  };

  public query ({ caller }) func getBookings() : async [Booking] {
    bookings.values().toArray().sort(Booking.compareByDate);
  };

  public query ({ caller }) func getBookingsByStatus(status : Text) : async [Booking] {
    let iter = bookings.values().filter(func(booking) { booking.status == status });
    iter.toArray().sort(Booking.compareByDate);
  };

  // Workers
  public shared ({ caller }) func createOrUpdateWorker(worker : Worker) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create or update workers");
    };
    if (worker.id == 0) {
      workers.add(
        workerId,
        {
          worker with
          id = workerId;
        },
      );
      workerId += 1;
    } else {
      workers.add(worker.id, worker);
    };
  };

  public shared ({ caller }) func deleteWorker(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete workers");
    };
    if (not workers.containsKey(id)) {
      Runtime.trap("Worker does not exist. ");
    };
    workers.remove(id);
  };

  public query ({ caller }) func getWorkers() : async [Worker] {
    workers.values().toArray().sort();
  };

  public query ({ caller }) func getAvailableWorkers() : async [Worker] {
    let iter = workers.values().filter(func(worker) { worker.available });
    iter.toArray().sort();
  };

  // Testimonials
  public shared ({ caller }) func createTestimonial(testimonial : Testimonial) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create testimonials");
    };
    let newTestimonial = {
      testimonial with
      id = testimonialId;
    };
    testimonials.add(testimonialId, newTestimonial);
    testimonialId += 1;
  };

  public shared ({ caller }) func updateTestimonial(testimonial : Testimonial) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update testimonials");
    };
    if (not testimonials.containsKey(testimonial.id)) {
      Runtime.trap("Testimonial does not exist. ");
    };
    testimonials.add(testimonial.id, testimonial);
  };

  public shared ({ caller }) func deleteTestimonial(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete testimonials");
    };
    if (not testimonials.containsKey(id)) {
      Runtime.trap("Testimonial does not exist. ");
    };
    testimonials.remove(id);
  };

  public query ({ caller }) func getTestimonialsByType(pathType : Text) : async [Testimonial] {
    testimonials.values().filter(func(testimonial) { testimonial.pathType == pathType }).toArray().sort();
  };
};
