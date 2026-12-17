import { useEffect, useState } from "react";
import { getBookings, getSubscribers, subscribeStore, type BookingRecord, type SubscriberRecord } from "../lib/store";

export default function useStoreData(): { bookings: BookingRecord[]; subscribers: SubscriberRecord[] } {
  const [bookings, setBookings] = useState<BookingRecord[]>(getBookings);
  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>(getSubscribers);

  useEffect(() => subscribeStore(() => {
    setBookings(getBookings());
    setSubscribers(getSubscribers());
  }), []);

  return { bookings, subscribers };
}
