import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Testimonial {
    id: bigint;
    pathType: string;
    authorName: string;
    reviewText: string;
    rating: bigint;
}
export interface Service {
    id: bigint;
    categoryId: bigint;
    nameEn: string;
    nameHi: string;
    pathType: string;
    price: string;
}
export interface Booking {
    id: bigint;
    customerName: string;
    status: string;
    scheduledDate: string;
    createdAt: bigint;
    bookingType: string;
    workersNeeded: bigint;
    serviceId: bigint;
    phone: string;
    location: string;
}
export interface Worker {
    id: bigint;
    nameEn: string;
    nameHi: string;
    role: string;
    available: boolean;
    rating: number;
}
export interface ServiceCategory {
    id: bigint;
    nameEn: string;
    nameHi: string;
    pathType: string;
    icon: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBooking(booking: Booking): Promise<void>;
    createOrUpdateService(service: Service): Promise<void>;
    createOrUpdateServiceCategory(category: ServiceCategory): Promise<void>;
    createOrUpdateWorker(worker: Worker): Promise<void>;
    createTestimonial(testimonial: Testimonial): Promise<void>;
    deleteBooking(id: bigint): Promise<void>;
    deleteService(id: bigint): Promise<void>;
    deleteServiceCategory(id: bigint): Promise<void>;
    deleteTestimonial(id: bigint): Promise<void>;
    deleteWorker(id: bigint): Promise<void>;
    getAvailableWorkers(): Promise<Array<Worker>>;
    getBookings(): Promise<Array<Booking>>;
    getBookingsByStatus(status: string): Promise<Array<Booking>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getServiceCategories(): Promise<Array<ServiceCategory>>;
    getServiceCategoriesByType(pathType: string): Promise<Array<ServiceCategory>>;
    getServices(): Promise<Array<Service>>;
    getServicesByCategory(categoryId: bigint): Promise<Array<Service>>;
    getTestimonialsByType(pathType: string): Promise<Array<Testimonial>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWorkers(): Promise<Array<Worker>>;
    initialize(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateBooking(booking: Booking): Promise<void>;
    updateTestimonial(testimonial: Testimonial): Promise<void>;
}
