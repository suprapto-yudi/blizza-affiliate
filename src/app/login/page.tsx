'use client'; // Wajib ditambahkan di Next.js untuk menggunakan Hooks seperti useState

import React, { useState } from 'react';

// === DATABASE SEMENTARA (DUMMY DATA) ===
// Data ini disimpan di frontend hanya untuk uji coba fungsionalitas.
const DUMMY_AFFILIATE_DB = [
    { email: "affiliate@blizza.com", password: "password123", name: "Affiliator Blizza" },
    { email: "user@example.com", password: "12345", name: "Pengguna Contoh" },
];
// ======================================

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); // Reset error message

        // 1. Validasi Input Kosong
        if (!email || !password) {
            setError('Email dan Password wajib diisi.');
            return;
        }

        // 2. Cek di Dummy Database
        const user = DUMMY_AFFILIATE_DB.find(
            u => u.email === email && u.password === password
        );

        if (user) {
            alert(`Login Berhasil! Selamat datang, ${user.name}.`);
            // Di aplikasi nyata: Redirect ke dashboard
            // window.location.href = '/dashboard'; 
        } else {
            setError('Email atau Password salah. Silakan coba lagi.');
        }
    };

    return (
        <div className="min-h-screen bg-grid-pattern flex flex-col items-center justify-center p-4 text-gray-800">
            
            <a href="/" className="text-3xl font-bold text-rose-gold mb-8" aria-label="Back to Blizza homepage">
                Blizza
            </a>
            
            <div id="login-form-container" className="w-full max-w-md">
                <div className="glassmorphism p-8 rounded-2xl shadow-lg">
                    <h2 className="text-2xl font-bold text-center mb-6">Affiliate Login</h2>
                    
                    {/* Tampilkan Error Global */}
                    {error && (
                        <p className="text-center error-message mb-4" style={{ display: 'block' }}>
                            {error}
                        </p>
                    )}

                    <form onSubmit={handleLogin} noValidate>
                        <div className="space-y-4">
                            {/* Email Input */}
                            <div>
                                <label htmlFor="login-email" className="block text-sm font-medium text-gray-700">Email</label>
                                <input 
                                    type="email" 
                                    id="login-email" 
                                    name="email" 
                                    className="input mt-1 block w-full px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-rose-gold" 
                                    required 
                                    aria-label="Email Address" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                {/* Error message per field Dihapus, diganti dengan error global */}
                            </div>
                            {/* Password Input */}
                            <div>
                                <label htmlFor="login-password" className="block text-sm font-medium text-gray-700">Password</label>
                                <input 
                                    type="password" 
                                    id="login-password" 
                                    name="password" 
                                    className="input mt-1 block w-full px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-rose-gold" 
                                    required 
                                    aria-label="Password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mt-8">
                            <button type="submit" className="w-full bg-soft-pink text-white font-bold py-3 px-4 rounded-lg shadow-md transform hover:-translate-y-0.5 transition-all duration-300 hover-gradient" aria-label="Log in to your account">
                                Login
                            </button>
                        </div>
                    </form>
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Don't have an account? 
                        <a href="/signup" className="font-medium text-rose-gold hover:underline" aria-label="Switch to Sign Up page">Sign up here</a>
                    </p>
                </div>
            </div>
        </div>
    );
}