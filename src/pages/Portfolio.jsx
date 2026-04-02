import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign, Activity, Calendar, History, Wallet, Landmark, Info } from "lucide-react";

// Mock Projects
const PROJECTS = [
  { id: 1, name: "Skyline Residency", location: "Dubai", initialPrice: 450, growth: 12.5, status: "Active", spark: [10, 25, 15, 30, 20, 45, 35, 50] },
  { id: 2, name: "Harbor View Mall", location: "Singapore", initialPrice: 1200, growth: 8.2, status: "Funding", spark: [40, 35, 45, 30, 50, 40, 60, 55] },
  { id: 3, name: "Eco Village Complex", location: "Vancouver", initialPrice: 890, growth: 15.1, status: "Active", spark: [20, 40, 30, 45, 35, 55, 45, 65] },
  { id: 4, name: "Techno Park Towers", location: "Mumbai", initialPrice: 560, growth: 22.4, status: "Planned", spark: [15, 20, 10, 25, 20, 30, 25, 40] },
];

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [filter, setFilter] = useState("Quarterly");
  const [shares, setShares] = useState(PROJECTS.map(p => ({ ...p, currentPrice: p.initialPrice })));
  const [balance, setBalance] = useState(25400.00);

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setShares(prev => prev.map(p => ({
        ...p,
        currentPrice: +(p.currentPrice + (Math.random() - 0.45) * 5).toFixed(2)
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const calculateReturn = (initial, current) => {
    const diff = ((current - initial) / initial) * 100;
    const factor = filter === "6 Months" ? 1.8 : filter === "Yearly" ? 3.5 : 1;
    return (diff * factor).toFixed(2);
  };

  return (
    <div className="portfolio-page animate-fade-in" style={{ paddingTop: '100px', background: '#0a0b10', minHeight: '100vh' }}>
      <div className="container" style={{ paddingBottom: '80px' }}>
        
        {/* Header Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="premium-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
             <div className="glass-effect" style={{ padding: '16px', borderRadius: '16px', color: 'var(--primary)' }}><Wallet size={32} /></div>
             <div>
                <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Trading Balance</p>
                <h2 style={{ fontSize: '28px', color: '#fff' }}>${balance.toLocaleString()} <span style={{ fontSize: '14px', color: 'var(--accent-green)' }}>+4.2%</span></h2>
             </div>
          </motion.div>
          <motion.div initial={{ opacity: 1, y: 0 }} className="premium-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
             <div className="glass-effect" style={{ padding: '16px', borderRadius: '16px', color: 'var(--accent-blue)' }}><Activity size={32} /></div>
             <div>
                <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Active Investments</p>
                <h2 style={{ fontSize: '28px' }}>$112,450.00</h2>
             </div>
          </motion.div>
          <motion.div initial={{ opacity: 1, y: 0 }} className="premium-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
             <div className="glass-effect" style={{ padding: '16px', borderRadius: '16px', color: 'var(--primary)' }}><TrendingUp size={32} /></div>
             <div>
                <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Total P/L</p>
                <h2 style={{ fontSize: '28px' }}>+$18,230.22</h2>
             </div>
          </motion.div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '30px' }}>
          <div>
            <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Global Property <span style={{ color: 'var(--primary)' }}>Index</span></h1>
            <p style={{ color: 'var(--text-dim)' }}>Real-time updates of our construction assets.</p>
          </div>
          <div className="glass-effect" style={{ padding: '5px', borderRadius: '12px', display: 'flex', gap: '5px' }}>
            {["Quarterly", "6 Months", "Yearly"].map(t => (
              <button 
                key={t}
                onClick={() => setFilter(t)}
                style={{ 
                  background: filter === t ? 'var(--primary)' : 'transparent',
                  color: filter === t ? '#000' : 'var(--text-dim)',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  fontWeight: '600',
                  fontSize: '14px'
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Project List */}
        <div style={{ background: 'var(--bg-card)', borderRadius: '24px', border: '1px solid var(--glass-border)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '20px 24px', color: 'var(--text-dim)', fontWeight: '500' }}>Project Asset</th>
                <th style={{ padding: '20px 24px', color: 'var(--text-dim)', fontWeight: '500' }}>Live Value</th>
                <th style={{ padding: '20px 24px', color: 'var(--text-dim)', fontWeight: '500' }}>Market Trend</th>
                <th style={{ padding: '20px 24px', color: 'var(--text-dim)', fontWeight: '500' }}>24h Change</th>
                <th style={{ padding: '20px 24px', color: 'var(--text-dim)', fontWeight: '500' }}>Return ({filter})</th>
                <th style={{ padding: '20px 24px', color: 'var(--text-dim)', fontWeight: '500', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {shares.map((project) => {
                const isPositive = project.currentPrice >= project.initialPrice;
                return (
                  <tr key={project.id} className="table-row-hover" style={{ borderBottom: '1px solid var(--glass-border)', transition: '0.2s' }}>
                    <td style={{ padding: '20px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '40px', height: '40px', background: 'var(--glass)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                          <Landmark size={20} />
                        </div>
                        <div>
                          <p style={{ fontWeight: '600', color: '#fff' }}>{project.name}</p>
                          <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>{project.location}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '20px 24px' }}>
                      <p style={{ fontWeight: '600' }}>${project.currentPrice.toLocaleString()}</p>
                    </td>
                    <td style={{ padding: '20px 24px' }}>
                      <svg width="100" height="30" style={{ overflow: 'visible' }}>
                        <polyline
                          fill="none"
                          stroke={isPositive ? "var(--accent-green)" : "var(--accent-red)"}
                          strokeWidth="2"
                          points={project.spark.map((y, i) => `${i * 14},${30 - y/2}`).join(' ')}
                          className="sparkline"
                        />
                      </svg>
                    </td>
                    <td style={{ padding: '20px 24px' }}>
                      <span style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '4px', 
                        color: isPositive ? 'var(--accent-green)' : 'var(--accent-red)',
                        background: isPositive ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                        padding: '4px 10px',
                        borderRadius: '20px',
                        width: 'fit-content',
                        fontSize: '14px'
                      }}>
                        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {isPositive ? '+' : '-'}{(Math.random() * 2).toFixed(2)}%
                      </span>
                    </td>
                    <td style={{ padding: '20px 24px' }}>
                      <span style={{ color: 'var(--primary)', fontWeight: '700' }}>+{calculateReturn(project.initialPrice, project.currentPrice)}%</span>
                    </td>
                    <td style={{ padding: '20px 24px', textAlign: 'right' }}>
                      <button className="btn-primary" style={{ padding: '8px 20px', fontSize: '14px' }}>Invest</button>
                      <button className="btn-outline" style={{ marginLeft: '10px', padding: '8px 20px', fontSize: '14px' }}>Withdraw</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Info Card */}
        <div className="glass-effect" style={{ marginTop: '40px', padding: '30px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
           <Info className="text-primary" />
           <div>
             <h4 style={{ marginBottom: '8px' }}>Gradual Investment Growth</h4>
             <p style={{ color: 'var(--text-dim)', lineHeight: '1.6' }}>
               Your investment value is recalculated in real-time based on construction progress, occupancy rates, and market valuation. 
               Withdrawals can be processed <strong>anytime</strong> directly to your linked wallet with zero lock-in periods.
             </p>
           </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .table-row-hover:hover {
          background: rgba(255,255,255,0.015);
        }
      `}} />
    </div>
  );
};

export default Portfolio;
