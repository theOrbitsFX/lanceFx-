"use client";

import React, { useState } from 'react';

export default function Home() {
  const [amount, setAmount] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleGenerateLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !clientEmail) return;
    
    // Simulate generating a payment link via Soroban MVP contract
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setAmount('');
      setClientEmail('');
    }, 3000);
  };

  return (
    <main className="dashboard-container">
      <header>
        <div className="logo">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="url(#gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6C5CE7" />
                <stop offset="100%" stopColor="#00B894" />
              </linearGradient>
            </defs>
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
          LanceFx
        </div>
        <button className="profile-btn">GB · 0xAbc...8f2</button>
      </header>

      <div className="grid">
        <section className="glass-panel balance-card">
          <div>
            <div className="balance-label">Available Balance</div>
            <div className="balance-amount">
              $4,250.00 <span className="currency-badge">USDC</span>
            </div>
          </div>
          <button className="action-btn">Withdraw Funds</button>
        </section>

        <section className="glass-panel">
          <h2 className="section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Request Payment
          </h2>
          <form className="invoice-form" onSubmit={handleGenerateLink}>
            <div className="input-group">
              <label>Amount (USDC)</label>
              <input 
                type="number" 
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>Client Email</label>
              <input 
                type="email" 
                placeholder="client@company.com" 
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="action-btn" style={{ width: '100%', marginTop: '10px' }}>
              {showSuccess ? 'Link Copied!' : 'Generate Payment Link'}
            </button>
          </form>
        </section>

        <section className="glass-panel">
          <h2 className="section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            Recent Settlements
          </h2>
          <div className="transaction-list">
            {[
              { client: 'Acme Corp', desc: 'Website Redesign', amount: '+$1,200.00', date: 'Today, 2:45 PM' },
              { client: 'TechStart Inc', desc: 'Backend API', amount: '+$850.00', date: 'Yesterday' },
              { client: 'Jane Doe', desc: 'Logo Design', amount: '+$400.00', date: 'May 18' },
            ].map((tx, i) => (
              <div className="transaction-item" key={i}>
                <div className="tx-info">
                  <div className="tx-icon">↓</div>
                  <div className="tx-details">
                    <h4>{tx.client}</h4>
                    <p>{tx.desc} · {tx.date}</p>
                  </div>
                </div>
                <div className="tx-amount">{tx.amount}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
