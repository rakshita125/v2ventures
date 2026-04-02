import React from "react";
import { motion } from "framer-motion";
import { User, Settings, Lock, Bell, LogOut, ChevronRight, PieChart, Landmark, Shield, CreditCard, Activity, Calendar } from "lucide-react";

const Account = () => {
    const transactions = [
        { id: 1, type: "Withdraw", amount: -4500.00, date: "22 Mar 2026", status: "Success", project: "Skyline Residency" },
        { id: 2, type: "Investment", amount: 12000.00, date: "15 Mar 2026", status: "Success", project: "Harbor View Mall" },
        { id: 3, type: "Dividend", amount: 320.50, date: "10 Mar 2026", status: "Success", project: "Eco Village" },
        { id: 4, type: "Investment", amount: 5000.00, date: "01 Mar 2026", status: "Success", project: "Techno Park" },
        { id: 5, type: "Withdraw", amount: -150.00, date: "25 Feb 2026", status: "Failed", project: "Gas Fee" },
    ];

    return (
        <div className="account-page animate-fade-in" style={{ paddingTop: '100px', background: '#0a0b10', minHeight: '100vh' }}>
            <div className="container" style={{ paddingBottom: '80px' }}>
                <h1 style={{ marginBottom: '40px', fontSize: '32px' }}>Account <span style={{ color: 'var(--primary)' }}>Dashboard</span></h1>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                    
                    {/* Left Column: Profile & Menu */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        
                        {/* Profile Info */}
                        <div className="premium-card" style={{ padding: '30px', textAlign: 'center' }}>
                            <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 20px' }}>
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="Avatar" style={{ width: '100%', borderRadius: '50%', background: 'var(--glass)' }} />
                                <div style={{ position: 'absolute', bottom: '0', right: '0', background: 'var(--accent-green)', padding: '4px', borderRadius: '50%', border: '2px solid #000' }}>
                                    <Shield size={14} color="#000" />
                                </div>
                            </div>
                            <h3 style={{ fontSize: '20px', marginBottom: '4px' }}>Alexander Knight</h3>
                            <p style={{ color: 'var(--text-dim)', fontSize: '14px', marginBottom: '20px' }}>Premium Investor since 2024</p>
                            <span style={{ background: 'rgba(192, 161, 114, 0.1)', color: 'var(--primary)', padding: '6px 14px', borderRadius: '30px', fontSize: '12px', fontWeight: 'bold', border: '1px solid var(--primary)' }}>
                                TIER 3 - BUILDER
                            </span>
                        </div>

                        {/* Side Menu */}
                        <div className="premium-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            {[
                                { name: "Personal Data", icon: <User size={18} /> },
                                { name: "Billing Details", icon: <CreditCard size={18} /> },
                                { name: "Privacy & Security", icon: <Lock size={18} /> },
                                { name: "Notifications", icon: <Bell size={18} />, badge: 3 },
                                { name: "Settings", icon: <Settings size={18} /> },
                                { name: "Sign Out", icon: <LogOut size={18} />, red: true },
                            ].map((item, idx) => (
                                <div key={idx} className="menu-item-hover" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderRadius: '12px', color: item.red ? 'var(--accent-red)' : 'inherit', cursor: 'pointer', transition: '0.2s' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        {item.icon}
                                        <span style={{ fontSize: '15px' }}>{item.name}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        {item.badge && <span style={{ background: 'var(--primary)', color: '#000', padding: '2px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold' }}>{item.badge}</span>}
                                        <ChevronRight size={16} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Portfolio & Activity */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        
                        {/* Summary Cards */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div className="premium-card" style={{ padding: '24px' }}>
                                <p style={{ color: 'var(--text-dim)', fontSize: '12px', marginBottom: '10px', textTransform: 'uppercase' }}>Assets Under Management</p>
                                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                                    <h2 style={{ fontSize: '28px' }}>$342,000</h2>
                                    <span style={{ color: 'var(--accent-green)', fontSize: '14px', marginBottom: '5px' }}>+12%</span>
                                </div>
                            </div>
                            <div className="premium-card" style={{ padding: '24px' }}>
                                <p style={{ color: 'var(--text-dim)', fontSize: '12px', marginBottom: '10px', textTransform: 'uppercase' }}>Available to Withdraw</p>
                                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                                    <h2 style={{ fontSize: '28px' }}>$15,200</h2>
                                    <button className="btn-primary" style={{ padding: '5px 12px', fontSize: '12px' }}>Request</button>
                                </div>
                            </div>
                        </div>

                        {/* Recent Transactions */}
                        <div className="premium-card" style={{ padding: '30px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                <h3 style={{ fontSize: '20px' }}>Recent Activity</h3>
                                <button style={{ background: 'transparent', color: 'var(--primary)', fontWeight: 'bold', fontSize: '14px' }}>View All</button>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {transactions.map((tx) => (
                                    <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                            <div style={{ 
                                                width: '44px', height: '44px', borderRadius: '12px', background: 'var(--glass)', 
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                color: tx.amount < 0 ? 'var(--accent-red)' : 'var(--accent-green)'
                                             }}>
                                                {tx.amount < 0 ? <Activity size={20} /> : <PieChart size={20} />}
                                            </div>
                                            <div>
                                                <p style={{ fontWeight: '600', fontSize: '15px' }}>{tx.project}</p>
                                                <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>{tx.date} • {tx.type}</p>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <p style={{ fontWeight: '700', fontSize: '16px', color: tx.amount < 0 ? 'var(--text-main)' : 'var(--accent-green)' }}>
                                                {tx.amount < 0 ? '' : '+'}${Math.abs(tx.amount).toLocaleString()}
                                            </p>
                                            <p style={{ fontSize: '12px', color: tx.status === 'Success' ? 'var(--accent-green)' : 'var(--accent-red)' }}>{tx.status}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Help Desk */}
                        <div className="glass-effect" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(90deg, rgba(192,161,114,0.1), transparent)' }}>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <Shield className="text-primary" />
                                <div>
                                    <h5 style={{ margin: 0 }}>Security Center</h5>
                                    <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Your 2FA is active and your assets are insured.</p>
                                </div>
                            </div>
                            <button className="btn-outline" style={{ padding: '8px 20px', fontSize: '12px' }}>Verify Identity</button>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{ __html: `
                .menu-item-hover:hover {
                    background: var(--glass);
                }
            `}} />
        </div>
    );
};

export default Account;
