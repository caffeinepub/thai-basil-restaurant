import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Reservation {
    date: string;
    name: string;
    specialRequests: string;
    time: string;
    timestamp: Time;
    partySize: bigint;
    phone: string;
}
export interface MenuItem {
    id: bigint;
    name: string;
    description: string;
    isPopular: boolean;
    category: string;
    price: number;
}
export type Time = bigint;
export interface Review {
    date: Time;
    name: string;
    comment: string;
    rating: bigint;
}
export interface backendInterface {
    addMenuItem(name: string, description: string, price: number, category: string): Promise<void>;
    getAllReservations(): Promise<Array<Reservation>>;
    getMenuItems(): Promise<Array<MenuItem>>;
    getMenuItemsByCategory(category: string): Promise<Array<MenuItem>>;
    getPopularItems(): Promise<Array<MenuItem>>;
    getReviews(): Promise<Array<Review>>;
    getTodaysReservations(date: string): Promise<Array<Reservation>>;
    markAsPopular(id: bigint): Promise<void>;
    submitReservation(name: string, phone: string, date: string, time: string, partySize: bigint, specialRequests: string): Promise<void>;
    submitReview(name: string, rating: bigint, comment: string): Promise<void>;
    updateMenuItem(id: bigint, name: string, description: string, price: number, category: string): Promise<void>;
}
