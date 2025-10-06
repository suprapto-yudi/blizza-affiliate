'use client'; 

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // <<< TAMBAH INI

// === DATABASE SEMENTARA (DUMMY DATA) ===
let DUMMY_AFFILIATE_DB_SIGNUP = [
    { email: "affiliate@blizza.com", name: "Affiliator Blizza" }, 
    { email: "user@example.com", name: "Pengguna Contoh" },
];
// ======================================

export default function SignupPage() {
    // 1. Inisialisasi Router
    const router = useRouter(); // <<< TAMBAH INI

    const [formData, setFormData] = useState({
        fullName: '', email: '', password: '', phone: '', shopeeAccount: '', address: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // 1. Validasi Input Kosong
        for (const key in formData) {
            if (!formData[key as keyof typeof formData]) {
                setError('Ups! Semua data wajib diisi, Bro. Yuk, lengkapi dulu formulirnya ya!');
                return;
            }
        }

        // 2. Validasi Email Unik
        const inputEmailLower = formData.email.toLowerCase();
        
        const emailExists = DUMMY_AFFILIATE_DB_SIGNUP.some(
            user => user.email.toLowerCase() === inputEmailLower
        );
        
        if (emailExists) {
            setError('Wah, email ini udah ada! Coba Login, atau pakai email lain ya.');
            return;
        }

        // 3. Tambahkan ke Dummy Database
        const newUser = {
            email: formData.email,
            password: formData.password,
            name: formData.fullName,
        };
        DUMMY_AFFILIATE_DB_SIGNUP.push(newUser); 
        
        console.log("Database Setelah Pendaftaran:", DUMMY_AFFILIATE_DB_SIGNUP);

        // 4. Sukses: Tampilkan pesan sukses sebentar, lalu redirect
        setSuccess('Pendaftaran Berhasil! Mengarahkanmu ke halaman Login...');
        
        // Pengalihan halaman setelah 2 detik (untuk memberi waktu user melihat pesan sukses)
        setTimeout(() => {
            router.push('/login'); // <<< KODE REDIRECT KE /login
        }, 2000); // 2000 milidetik = 2 detik

        setFormData({ fullName: '', email: '', password: '', phone: '', shopeeAccount: '', address: '' });
    };

    return (
        <div className="min-h-screen bg-grid-pattern flex flex-col items-center justify-center p-4 text-gray-800">
            
            <a href="/" className="text-3xl font-bold text-rose-gold mb-8" aria-label="Back to Blizza homepage">
                Blizza
            </a>

            <div id="signup-form-container" className="w-full max-w-md">
                <div className="glassmorphism p-8 rounded-2xl shadow-lg">
                    <h2 className="text-2xl font-bold text-center mb-6">Create Affiliate Account</h2>
                    
                    {/* Tampilkan Status Global */}
                    {error && (
                        <p className="text-center error-message mb-4 font-semibold" style={{ display: 'block' }}>
                            {error}
                        </p>
                    )}
                    {success && (
                        <p className="text-center text-green-600 font-semibold mb-4" style={{ display: 'block' }}>
                            {success}
                        </p>
                    )}

                    <form onSubmit={handleSignup} noValidate>
                        <div className="space-y-4">
                            {/* ... (Input fields tetap sama) ... */}
                            <div>
                                <label htmlFor="signup-name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" id="signup-name" name="fullName" className="input mt-1 block w-full px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-rose-gold" required aria-label="Full Name" value={formData.fullName} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="signup-email" className="block text-sm font-medium text-gray-700">Email</label>
                                <input type="email" id="signup-email" name="email" className="input mt-1 block w-full px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-rose-gold" required aria-label="Email Address" value={formData.email} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="signup-password" className="block text-sm font-medium text-gray-700">Password</label>
                                <input type="password" id="signup-password" name="password" className="input mt-1 block w-full px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-rose-gold" required aria-label="Password" value={formData.password} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="signup-phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input type="tel" id="signup-phone" name="phone" className="input mt-1 block w-full px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-rose-gold" required aria-label="Phone Number" value={formData.phone} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="signup-shopee" className="block text-sm font-medium text-gray-700">Shopee Affiliate Account Name</label>
                                <input type="text" id="signup-shopee" name="shopeeAccount" className="input mt-1 block w-full px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-rose-gold" required aria-label="Shopee Affiliate Account Name" value={formData.shopeeAccount} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="signup-address" className="block text-sm font-medium text-gray-700">Home Address</label>
                                <textarea id="signup-address" name="address" rows={3} className="input mt-1 block w-full px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-rose-gold" required aria-label="Home Address" value={formData.address} onChange={handleChange}></textarea>
                            </div>
                        </div>
                        <div className="mt-8">
                            <button type="submit" className="w-full bg-soft-pink text-white font-bold py-3 px-4 rounded-lg shadow-md transform hover:-translate-y-0.5 transition-all duration-300 hover-gradient" aria-label="Create your new account">
                                Sign Up
                            </button>
                        </div>
                    </form>
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Already have an account? 
                        <a href="/login" className="font-medium text-rose-gold hover:underline" aria-label="Switch to Login page">Login here</a>
                    </p>
                </div>
            </div>
        </div>
    );
}