"use client"

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { supabase } from '@/lib/supabase';

export type Order = {
    id: string;
    order_id: string;
    order_date: string;
    customer_name: string;
    email: string;
    phone: string;
    product_sku: string;
    product_name: string;
    category: string;
    unit_price_inr: number;
    quantity: number;
    total_amount_inr: number;
    city: string;
    state: string;
    pin_code: string;
    payment_method: string;
    order_status: string;
    is_repeat_customer: boolean;
    created_at: string;
};

type DataContextType = {
    orders: Order[]; // These will be the filtered orders
    allOrders: Order[]; // Raw data if needed
    loading: boolean;
    startDate: string | null;
    endDate: string | null;
    setStartDate: (date: string | null) => void;
    setEndDate: (date: string | null) => void;
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
    const [allOrders, setAllOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    // Date filter state (YYYY-MM-DD strings format for easy input compatibility)
    const [startDate, setStartDate] = useState<string | null>(null);
    const [endDate, setEndDate] = useState<string | null>(null);

    useEffect(() => {
        // Initial fetch
        const fetchOrders = async () => {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .order('order_date', { ascending: true }); // Getting all rows

            if (error) {
                console.error("Error fetching orders:", error);
            } else {
                setAllOrders(data as Order[]);
            }
            setLoading(false);
        };

        fetchOrders();

        // Setup realtime subscription
        const subscription = supabase
            .channel('public:orders')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, (payload) => {
                // Handle insert/update/delete
                console.log('Change received!', payload);
                if (payload.eventType === 'INSERT') {
                    setAllOrders(prev => [...prev, payload.new as Order]);
                } else if (payload.eventType === 'UPDATE') {
                    setAllOrders(prev => prev.map(o => o.id === payload.new.id ? payload.new as Order : o));
                } else if (payload.eventType === 'DELETE') {
                    setAllOrders(prev => prev.filter(o => o.id !== payload.old.id));
                }
            })
            .subscribe();

        return () => {
            supabase.removeChannel(subscription);
        };
    }, []);

    // Derived filtered orders
    const orders = useMemo(() => {
        return allOrders.filter(order => {
            if (!order.order_date) return false;

            // Use string comparison for YYYY-MM-DD to avoid timezone bugs
            const orderDateStr = order.order_date.split('T')[0];

            if (startDate && orderDateStr < startDate) return false;
            if (endDate && orderDateStr > endDate) return false;

            return true;
        });
    }, [allOrders, startDate, endDate]);

    return (
        <DataContext.Provider value={{
            orders,
            allOrders,
            loading,
            startDate,
            endDate,
            setStartDate,
            setEndDate
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
