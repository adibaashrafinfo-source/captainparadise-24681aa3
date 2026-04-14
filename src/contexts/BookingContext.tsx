import React, { createContext, useContext, useState, ReactNode } from "react";
import { Booking, Order } from "@/data/mockData";

interface BookingContextType {
  bookings: Booking[];
  orders: Order[];
  addBooking: (booking: Booking) => void;
  addOrder: (order: Order) => void;
  updateBookingStatus: (id: string, status: Booking["status"]) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const addBooking = (booking: Booking) => setBookings((p) => [...p, booking]);
  const addOrder = (order: Order) => setOrders((p) => [...p, order]);

  const updateBookingStatus = (id: string, status: Booking["status"]) => {
    setBookings((p) => p.map((b) => (b.id === id ? { ...b, status } : b)));
  };
  const updateOrderStatus = (id: string, status: Order["status"]) => {
    setOrders((p) => p.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <BookingContext.Provider value={{ bookings, orders, addBooking, addOrder, updateBookingStatus, updateOrderStatus }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBookings = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBookings must be used within BookingProvider");
  return ctx;
};
