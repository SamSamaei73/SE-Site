import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';

import MetricRing from '../components/MetricRing.jsx';
import '../styles/freight-progress.css';

const COMPARISON = [
  ['Unclear money trail', 'Clear payout upfront'],
  ['Hidden broker margin', 'Flat 8% platform fee'],
  ['Too many hands in the load', 'Cleaner connection'],
  ['Slow payment options', 'Faster pay path'],
  ['Factoring confusion', 'No separate factoring company'],
  ['You chase answers', 'One operating team'],
];

export default function Carriers() {
  useRouteMeta('/carriers');

  return (
    <Layout variant="default">
      <section className="hero sx-hero-carriers">
        <div className="hero-overlay" />
        <div className="hero-glow" />
        <div className="container" style={{ position: 'relative', zIndex: '3' }}>
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center', padding: '5rem 0' }}>
            <div className="scroll-animate">
              <span className="chip">
                <span className="chip-dot" /> Cargo Van Owner-Operators Welcome Here
              </span>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h1>
                Cargo Van and Sprinter Owner-Operators
                <br />
                <span className="text-emerald">Deserve Better</span>
              </h1>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto 2rem' }}>
                Smart Expedite is built for cargo van owner-operators and expedited carriers who want more. Transparent
                rates, <strong style={{ color: 'var(--emerald-light)' }}>24-hour SuperFastPay</strong>, and loads direct
                from shippers—no middlemen, no passed-around freight, no games. Just fair pay from a network built by
                former carriers who understand what you need.
              </p>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="btn-group justify-center">
                <a href="https://www.smartexpedite.app/" className="btn btn-primary">
                  Apply as a Cargo Van Carrier
                </a>{' '}
                <a href="#payment-options" className="btn btn-secondary">
                  See Payout Options
                </a>
              </div>
            </div>
            <div className="grid md-grid-4 gap-5" style={{ marginTop: '3rem' }}>
              <div className="scroll-animate" data-delay="400">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    color: 'var(--text)',
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                    <path d="M5 13l4 4L19 7" />
                  </svg>{' '}
                  <span style={{ fontSize: '14px' }}>Transparent Rates</span>
                </div>
              </div>
              <div className="scroll-animate" data-delay="500">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    color: 'var(--text)',
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                    <path d="M5 13l4 4L19 7" />
                  </svg>{' '}
                  <span style={{ fontSize: '14px' }}>24-Hour SuperFastPay</span>
                </div>
              </div>
              <div className="scroll-animate" data-delay="600">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    color: 'var(--text)',
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                    <path d="M5 13l4 4L19 7" />
                  </svg>{' '}
                  <span style={{ fontSize: '14px' }}>Direct Shipper Loads</span>
                </div>
              </div>
              <div className="scroll-animate" data-delay="700">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    color: 'var(--text)',
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                    <path d="M5 13l4 4L19 7" />
                  </svg>{' '}
                  <span style={{ fontSize: '14px' }}>No Hidden Middlemen</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="why-8-percent" className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Understanding the 8% Fee</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>
                Why Carriers Win
                <br />
                <span className="text-emerald">With Our 8% Fee</span>
              </h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto' }}>
                Most carriers only see the final load offer. They usually don't see the full shipper price, how many
                people touched the load, or how much margin was taken out before it reached them.
              </p>
            </div>
          </div>
          <div className="scroll-animate" style={{ maxWidth: '62rem', margin: '0 auto 3.5rem' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <p style={{ marginBottom: '1.25rem' }}>
                Smart Expedite keeps it simple. We charge one transparent{' '}
                <strong style={{ color: 'var(--emerald-light)' }}>8% platform fee</strong>—no hidden broker spread, no
                surprise deductions, no separate factoring process. That fee covers the work that usually happens out of
                sight:
              </p>
              <div className="grid md-grid-2 gap-3" style={{ marginBottom: '1.5rem' }}>
                <ul className="check-list">
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Direct shipper and customer access
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Load support from pickup to delivery
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    GPS tracking and status updates
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Paperwork review
                  </li>
                </ul>
                <ul className="check-list">
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Billing and collections
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Payment processing
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Support if a payment issue comes up
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    No separate factoring company to manage
                  </li>
                </ul>
              </div>
              <p style={{ margin: '0', color: 'var(--ink-strong)', fontWeight: '600' }}>
                You haul the freight. <span className="text-emerald">We handle the payment side.</span>
              </p>
            </div>
          </div>
          <div className="text-center" style={{ marginBottom: '2rem' }}>
            <div className="scroll-animate">
              <h3 id="carrier-clarity-title" style={{ fontSize: '1.5rem', maxWidth: '42ch', margin: '0 auto', lineHeight: '1.3' }}>
                Smart Expedite removes the guesswork so you can{' '}
                <span className="text-emerald">run your business with clarity</span>
              </h3>
            </div>
          </div>
          <table className="sx-freight-comparison" aria-labelledby="carrier-clarity-title">
            <thead><tr>
              <th scope="col">What carriers deal with today</th>
              <th scope="col">What Smart Expedite changes</th>
            </tr></thead>
            <tbody>
              {COMPARISON.map(([problem, solution]) => <tr key={problem}>
                <th scope="row">{problem}</th>
                <td><span className="sx-comparison-arrow" aria-hidden="true">→</span>{solution}</td>
              </tr>)}
            </tbody>
          </table>
          <div className="scroll-animate" style={{ maxWidth: '60rem', margin: '0 auto 3.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.85rem',
                padding: '1.1rem 1.5rem',
                borderRadius: '14px',
                border: '1px solid rgba(29, 122, 51, 0.35)',
                background: 'rgba(29, 122, 51, 0.06)',
              }}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--emerald)"
                strokeWidth="2"
                style={{ flexShrink: '0' }}
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>{' '}
              <p style={{ margin: '0', fontWeight: '700', color: 'var(--ink-strong)', textAlign: 'center' }}>
                You know the fee. You know the payout. <span className="text-emerald">You know when you get paid.</span>
              </p>
            </div>
          </div>
          <div className="text-center" style={{ marginBottom: '2rem' }}>
            <div className="scroll-animate">
              <h3 style={{ fontSize: '1.5rem' }}>
                Example: <span className="text-emerald">$1,000</span> Approved Carrier Payout
              </h3>
            </div>
          </div>
          <div className="grid md-grid-3 gap-5" style={{ marginBottom: '1.25rem' }}>
            <div className="scroll-animate">
              <div className="card text-center" style={{ height: '100%' }}>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>10-Day Pay</h3>
                <p className="text-muted" style={{ fontSize: '13px', marginBottom: '1rem' }}>
                  0% fee
                </p>
                <MetricRing id="payout-1000" value="$1,000" />
                <p className="text-muted" style={{ fontSize: '14px', margin: '0' }}>
                  Best when you want to keep the full approved payout.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="150">
              <div className="card text-center" style={{ height: '100%' }}>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>5-Day Pay</h3>
                <p className="text-muted" style={{ fontSize: '13px', marginBottom: '1rem' }}>
                  1.5% fee
                </p>
                <MetricRing id="payout-985" value="$985" />
                <p className="text-muted" style={{ fontSize: '14px', margin: '0' }}>
                  Good option for faster cash flow.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="card text-center" style={{ height: '100%' }}>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>24-Hour Pay</h3>
                <p className="text-muted" style={{ fontSize: '13px', marginBottom: '1rem' }}>
                  3% fee
                </p>
                <MetricRing id="payout-970" value="$970" />
                <p className="text-muted" style={{ fontSize: '14px', margin: '0' }}>
                  Best when you need the money quickly.
                </p>
              </div>
            </div>
          </div>
          <div className="text-center" style={{ marginBottom: '3.5rem' }}>
            <p className="text-muted" style={{ fontSize: '14px', maxWidth: '70ch', margin: '0 auto' }}>
              No separate factoring submission. No chasing brokers. And no chargeback for shipper non-payment once a
              load is completed properly and approved.<span style={{ color: 'var(--emerald)' }}>*</span>
            </p>
            <p
              className="text-muted"
              style={{ fontSize: '12px', maxWidth: '70ch', margin: '0.5rem auto 0', opacity: '0.8' }}
            >
              *Standard exceptions apply—such as cargo claims, fraud, missing or late paperwork, damaged freight, or
              contract violations.
            </p>
          </div>
          <div className="text-center" style={{ marginBottom: '2rem' }}>
            <div className="scroll-animate">
              <h3 style={{ fontSize: '1.5rem' }}>
                Factoring Headaches{' '}
                <span className="text-muted" style={{ fontWeight: '400' }}>
                  vs
                </span>{' '}
                Simple Smart Expedite Pay
              </h3>
            </div>
          </div>
          <div className="scroll-animate" style={{ maxWidth: '62rem', margin: '0 auto 3.5rem' }}>
            <div className="card" style={{ padding: '1.5rem' }}>
              <div className="grid md-grid-2 gap-5" style={{ marginBottom: '1rem' }}>
                <p className="section-label" style={{ color: '#ef4444', margin: '0' }}>
                  Traditional Factoring
                </p>
                <p className="section-label" style={{ margin: '0' }}>
                  Smart Expedite
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="grid md-grid-2 gap-5">
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(239,68,68,0.06)',
                      border: '1px solid rgba(239,68,68,0.18)',
                    }}
                  >
                    1. You finish the load
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--text)',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(29, 122, 51, 0.07)',
                      border: '1px solid rgba(29, 122, 51, 0.22)',
                    }}
                  >
                    1. You complete the load
                  </div>
                </div>
                <div className="grid md-grid-2 gap-5">
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(239,68,68,0.06)',
                      border: '1px solid rgba(239,68,68,0.18)',
                    }}
                  >
                    2. You send invoices manually
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--text)',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(29, 122, 51, 0.07)',
                      border: '1px solid rgba(29, 122, 51, 0.22)',
                    }}
                  >
                    2. Paperwork stays in the platform
                  </div>
                </div>
                <div className="grid md-grid-2 gap-5">
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(239,68,68,0.06)',
                      border: '1px solid rgba(239,68,68,0.18)',
                    }}
                  >
                    3. They charge you around 2.5–5%
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--text)',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(29, 122, 51, 0.07)',
                      border: '1px solid rgba(29, 122, 51, 0.22)',
                    }}
                  >
                    3. You choose 10-day, 5-day, or 24-hour pay
                  </div>
                </div>
                <div className="grid md-grid-2 gap-5">
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(239,68,68,0.06)',
                      border: '1px solid rgba(239,68,68,0.18)',
                    }}
                  >
                    4. If they are not paid, they may charge you back
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--text)',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(29, 122, 51, 0.07)',
                      border: '1px solid rgba(29, 122, 51, 0.22)',
                    }}
                  >
                    4. We handle customer collection
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="stats-bar"
        style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}
      >
        <div className="container">
          <div className="scroll-animate">
            <div className="stats-grid">
              <div className="stat-item">
                <MetricRing id="carrier-stat-≈ $2.00+" value="≈ $2.00+" />
                <div className="stat-label">Per Mile</div>
              </div>
              <div className="stat-item">
                <MetricRing id="carrier-stat-24hr" value="24hr" />
                <div className="stat-label">SuperFastPay Processing</div>
              </div>
              <div className="stat-item">
                <MetricRing id="carrier-stat-7,000+" value="7,000+" />
                <div className="stat-label">Verified Cargo Van Operators</div>
              </div>
              <div className="stat-item">
                <MetricRing id="carrier-stat-98%" value="98%" />
                <div className="stat-label">Carrier Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="section sx-map-wash">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Why Cargo Van Carriers Choose Us</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>
                The Movement for Carriers
                <br />
                <span className="text-emerald">Who Are Done Being Underpaid</span>
              </h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto' }}>
                We're not just another load board. We're a platform built by former carriers who understand the
                challenges you face every day—and we're fixing them.
              </p>
            </div>
          </div>
          <div className="grid md-grid-3 gap-5">
            <div className="scroll-animate">
              <div className="card feature-card" style={{ height: '100%' }}>
                <div className="icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>Transparent Rates</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  See exactly how much the shipper paid for the load and exactly what you take home—side by side, on one
                  screen, before you bid. The rate you see is the rate you get: no hidden broker spread, no last-minute
                  deductions, no surprise fees. Full transparency is the whole point.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="150">
              <div className="card feature-card" style={{ height: '100%' }}>
                <MetricRing id="carrier-fastpay" value="24-Hour" compact decorative />
                <h3 style={{ fontSize: '1.125rem' }}>24-Hour SuperFastPay</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Stop waiting 30-45 days to get paid. With SuperFastPay, upload your POD and receive payment within 24
                  hours via direct deposit. Keep your cash flow healthy and your business growing.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="card feature-card" style={{ height: '100%' }}>
                <div className="icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>Direct Shipper Loads</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  All loads come direct from verified shippers. No middlemen, no wondering who you're actually working
                  for. Build relationships with shippers who value your service and reliability.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="100">
              <div className="card feature-card" style={{ height: '100%' }}>
                <div className="icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>No Passed-Around Freight</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Every load is verified. We don't allow brokers to re-broker loads on our platform. You always know
                  exactly who you're hauling for and that the load is legitimate.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="200">
              <div className="card feature-card" style={{ height: '100%' }}>
                <div className="icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>AI Route Optimizer</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Our AI analyzes available loads, your location, fuel costs, and market rates to suggest the most
                  profitable routes. See estimated earnings and deadhead miles before you bid.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="card feature-card" style={{ height: '100%' }}>
                <MetricRing id="carrier-dispatch" value="24/7" compact decorative />
                <h3 style={{ fontSize: '1.125rem' }}>24/7 Dispatch Support</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Our dispatch team is available around the clock—not just during business hours. Whether it's 2 AM
                  breakdown assistance or a routing question, we're here for you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="payment-options" className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Payment Options</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>
                Get Paid
                <br />
                <span className="text-emerald">Your Way</span>
              </h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto' }}>
                Choose the payment speed that works for your cash flow. SuperFastPay fees are simple, transparent, and
                the lowest in the industry.
              </p>
            </div>
          </div>
          <div className="grid md-grid-3 gap-5" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <div className="pricing-tier" style={{ height: '100%' }}>
                <div className="text-center" style={{ marginBottom: '2rem' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Standard Pay</h3>
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    10 Business Days
                  </p>
                </div>
                <div className="text-center" style={{ marginBottom: '2rem' }}>
                  <MetricRing id="pay-fee-0%" value="0%" />
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    No Fees
                  </p>
                </div>
                <ul className="check-list" style={{ marginBottom: '2rem' }}>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    Payment within 10 business days
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    Direct deposit or check
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    Keep 100% of your rate
                  </li>
                </ul>
                <div className="pricing-tier-example">
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '0.25rem' }}>
                    Example: $1,000 load
                  </p>
                  <p style={{ color: 'var(--ink-strong)', fontWeight: '700' }}>
                    You receive: <span className="text-emerald">$1,000</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="scroll-animate" data-delay="150">
              <div className="pricing-tier featured" style={{ height: '100%' }}>
                <div className="pricing-tier-badge">MOST POPULAR</div>
                <div className="text-center" style={{ marginBottom: '2rem', marginTop: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>SuperFastPay</h3>
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    Next-Day Payment
                  </p>
                </div>
                <div className="text-center" style={{ marginBottom: '2rem' }}>
                  <MetricRing id="pay-fee-3%" value="3%" />
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    Fastest Cash Flow
                  </p>
                </div>
                <ul className="check-list" style={{ marginBottom: '2rem' }}>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    Paid within 24 hours of POD upload
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    Direct deposit to your account
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    Lowest quick-pay fee in the industry
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    {'Ideal for fuel & road expenses'}
                  </li>
                </ul>
                <div className="pricing-tier-example featured">
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '0.25rem' }}>
                    Example: $1,000 load
                  </p>
                  <p style={{ color: 'var(--ink-strong)', fontWeight: '700' }}>
                    You receive: <span className="text-emerald">$970</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="pricing-tier" style={{ height: '100%' }}>
                <div className="text-center" style={{ marginBottom: '2rem' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>ExpressPay</h3>
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    5-Day Express
                  </p>
                </div>
                <div className="text-center" style={{ marginBottom: '2rem' }}>
                  <MetricRing id="pay-fee-1.5%" value="1.5%" />
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    Low Fee, Quick Turnaround
                  </p>
                </div>
                <ul className="check-list" style={{ marginBottom: '2rem' }}>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    Paid within 5 business days
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    Direct deposit or check
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    Half the wait of standard pay
                  </li>
                  <li>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>{' '}
                    {'Great balance of speed & savings'}
                  </li>
                </ul>
                <div className="pricing-tier-example">
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '0.25rem' }}>
                    Example: $1,000 load
                  </p>
                  <p style={{ color: 'var(--ink-strong)', fontWeight: '700' }}>
                    You receive: <span className="text-emerald">$985</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid md-grid-3 gap-5">
            <div className="scroll-animate">
              <div className="card text-center" style={{ padding: '1.5rem', height: '100%' }}>
                <div className="card-icon" style={{ width: '48px', height: '48px', margin: '0 auto 1rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>No Hidden Fees</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  The percentage shown is all you pay. No setup fees, no monthly charges, no minimums.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="150">
              <div className="card text-center" style={{ padding: '1.5rem', height: '100%' }}>
                <div className="card-icon" style={{ width: '48px', height: '48px', margin: '0 auto 1rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Choose Per Load</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Select your payment option for each load. Use ExpressPay when you need it, standard when you don't.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="card text-center" style={{ padding: '1.5rem', height: '100%' }}>
                <div className="card-icon" style={{ width: '48px', height: '48px', margin: '0 auto 1rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{'Secure & Reliable'}</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Bank-level security. Funds deposited directly to your account—never held, never delayed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="equipment" className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Equipment We Need</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>
                We Need Your
                <br />
                <span className="text-emerald">Equipment</span>
              </h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto' }}>
                From cargo vans to 26-foot box trucks, we have high-paying loads for all expedited equipment types.
              </p>
            </div>
          </div>
          <div className="grid md-grid-2 lg-grid-4 gap-5">
            <div className="scroll-animate">
              <div className="equipment-img-card">
                <img src="/assets/Cargo_van.jpg" alt="Cargo Van" />{' '}
                <div className="equipment-img-card-body">
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Cargo Van</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    Up to 3,000 lbs • 280 cu ft
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <MetricRing id="rate-$1.85/mi" qualifier="Avg." value="$1.85/mi" />{' '}
                    <span className="text-muted" style={{ fontSize: '12px' }}>
                      High demand
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="scroll-animate" data-delay="100">
              <div className="equipment-img-card">
                <img src="/assets/Full size Van.jpg" alt="Sprinter Van" />{' '}
                <div className="equipment-img-card-body">
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Sprinter Van</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    Up to 5,000 lbs • 530 cu ft
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <MetricRing id="rate-$2.05/mi" qualifier="Avg." value="$2.05/mi" />{' '}
                    <span className="text-muted" style={{ fontSize: '12px' }}>
                      High demand
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="scroll-animate" data-delay="200">
              <div className="equipment-img-card">
                <img src="/assets/16_footer.jpg" alt="16ft Box Truck" />{' '}
                <div className="equipment-img-card-body">
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>16' Box Truck</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    Up to 7,000 lbs • 800 cu ft
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <MetricRing id="rate-$2.25/mi" qualifier="Avg." value="$2.25/mi" />{' '}
                    <span className="text-muted" style={{ fontSize: '12px' }}>
                      High demand
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="equipment-img-card">
                <img src="/assets/26 on the road.jpg" alt="26ft Box Truck" />{' '}
                <div className="equipment-img-card-body">
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>26' Box Truck</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    Up to 10,000 lbs • 1,400 cu ft
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <MetricRing id="rate-$2.45/mi" qualifier="Avg." value="$2.45/mi" />{' '}
                    <span className="text-muted" style={{ fontSize: '12px' }}>
                      Very high demand
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-animate text-center" style={{ marginTop: '2rem' }}>
            <p className="text-muted" style={{ marginBottom: '1rem' }}>
              Have different equipment? We may still have loads for you.
            </p>{' '}
            <Link to="/about#contact-support" className="btn btn-secondary">
              Contact Us About Your Equipment
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">How to Join</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>
                Get Approved in
                <br />
                <span className="text-emerald">24 Hours</span>
              </h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto' }}>
                Our streamlined onboarding process gets you hauling loads faster than any other platform.
              </p>
            </div>
          </div>
          <div className="steps-grid">
            <div className="scroll-animate">
              <div className="step-card card">
                <div className="step-number">1</div>
                <h3>Apply Online</h3>
                <p className="text-muted" style={{ fontSize: '13px', marginBottom: '0.75rem' }}>
                  Fill out our carrier application with your MC/DOT number, insurance information, and equipment
                  details. Takes about 10 minutes.
                </p>{' '}
                <span className="step-badge">~10 minutes</span>
              </div>
            </div>
            <div className="scroll-animate" data-delay="150">
              <div className="step-card card">
                <div className="step-number">2</div>
                <h3>Get Verified</h3>
                <p className="text-muted" style={{ fontSize: '13px', marginBottom: '0.75rem' }}>
                  We verify your authority, insurance certificates, and safety record with FMCSA. Most approvals happen
                  within 24 hours.
                </p>{' '}
                <span className="step-badge">Within 24 hours</span>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="step-card card">
                <div className="step-number">3</div>
                <h3>Start Hauling</h3>
                <p className="text-muted" style={{ fontSize: '13px', marginBottom: '0.75rem' }}>
                  Access our load marketplace, set your lane preferences, and start accepting loads. Our AI will suggest
                  the most profitable routes for you.
                </p>{' '}
                <span className="step-badge">Start earning immediately</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid lg-grid-2 gap-6" style={{ alignItems: 'center' }}>
            <div className="scroll-animate fade-left">
              <p className="section-label">Requirements</p>
              <h2>
                What You Need
                <br />
                <span className="text-emerald">to Join</span>
              </h2>
              <p style={{ marginBottom: '1.5rem' }}>
                We maintain high standards to protect our shippers and ensure only reliable, professional carriers are
                part of our network. Here's what we require:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="requirement-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>{' '}
                  <div>
                    <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.25rem' }}>
                      Active MC/DOT Authority
                    </strong>{' '}
                    <p className="text-muted" style={{ fontSize: '14px', margin: '0' }}>
                      Must have active operating authority for at least 6 months
                    </p>
                  </div>
                </div>
                <div className="requirement-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>{' '}
                  <div>
                    <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.25rem' }}>
                      $100,000 Cargo Insurance
                    </strong>{' '}
                    <p className="text-muted" style={{ fontSize: '14px', margin: '0' }}>
                      Minimum cargo coverage required (higher for specialized freight)
                    </p>
                  </div>
                </div>
                <div className="requirement-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>{' '}
                  <div>
                    <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.25rem' }}>
                      $1M Auto Liability
                    </strong>{' '}
                    <p className="text-muted" style={{ fontSize: '14px', margin: '0' }}>
                      Standard auto liability coverage required
                    </p>
                  </div>
                </div>
                <div className="requirement-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>{' '}
                  <div>
                    <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.25rem' }}>
                      Satisfactory Safety Rating
                    </strong>{' '}
                    <p className="text-muted" style={{ fontSize: '14px', margin: '0' }}>
                      No unsatisfactory safety ratings with FMCSA
                    </p>
                  </div>
                </div>
                <div className="requirement-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>{' '}
                  <div>
                    <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.25rem' }}>Valid W-9</strong>{' '}
                    <p className="text-muted" style={{ fontSize: '14px', margin: '0' }}>
                      Current W-9 for payment processing
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="scroll-animate fade-right">
              <div className="card" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Don't Meet All Requirements?</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                  If you're a newer carrier or don't meet all requirements, we may still be able to work with you.
                  Contact us to discuss your situation—we evaluate each carrier individually.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <Link
                    to="/about#contact-support"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      background: 'var(--scrim)',
                      border: '1px solid var(--line)',
                      borderRadius: '0.75rem',
                      textDecoration: 'none',
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>{' '}
                    <div>
                      <strong style={{ color: 'var(--ink-strong)', display: 'block' }}>Contact Us</strong>{' '}
                      <span className="text-muted" style={{ fontSize: '14px' }}>
                        Get in touch with our team
                      </span>
                    </div>
                  </Link>{' '}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1rem',
                      background: 'var(--scrim)',
                      border: '1px solid var(--line)',
                      borderRadius: '0.75rem',
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>{' '}
                    <div>
                      <strong style={{ color: 'var(--ink-strong)', display: 'block' }}>Email Us</strong>{' '}
                      <span className="text-muted" style={{ fontSize: '14px' }}>
                        carriers@smartexpedite.com
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: '56rem' }}>
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Carrier FAQ</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>
                Common
                <br />
                <span className="text-emerald">Questions</span>
              </h2>
            </div>
          </div>
          <div className="scroll-animate">
            <div className="faq-item">
              <button className="faq-question">
                <span>How long does the application process take?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  The application takes about 10 minutes to complete. Once submitted, we verify your authority,
                  insurance, and safety record with FMCSA. Most carriers are approved within 24 hours. You'll receive an
                  email notification once your account is activated.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>How does SuperFastPay work exactly?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  After you complete a delivery, upload your signed BOL and POD through our app or portal. Select
                  SuperFastPay (3% fee) or ExpressPay (1.5% fee) and the funds are deposited directly to your bank
                  account within the selected timeframe. You can also choose standard 10 business days terms with no
                  fee. You decide per load—no commitment required.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>What if I'm a newer carrier with less than 6 months authority?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  We evaluate newer carriers on a case-by-case basis. If you have relevant experience, good references,
                  and meet our insurance requirements, we may still be able to work with you. Contact our carrier
                  relations team to discuss your situation.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>How do I know the loads are legitimate?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  Every shipper on our platform is verified. We don't allow brokers to post loads, eliminating
                  double-brokering. You can see the shipper's name, contact info, and our direct relationship with them.
                  If anything ever seems off, our dispatch team is available 24/7 to verify load details.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>Is there a minimum number of loads I need to haul?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  No minimums, no commitments. Haul as much or as little as you want. Our platform is designed for
                  owner-operators who value flexibility. You're never locked into anything—use us when it makes sense
                  for your business.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>What support is available if I have issues on the road?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  Our dispatch team is available 24/7/365. Whether it's a delivery issue, routing question, breakdown
                  assistance referral, or anything else—call or text us anytime. We treat our carriers like partners
                  because that's what you are.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>How does pricing and bidding work?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  When a shipper posts a load, our AI price calculator suggests a fair market rate from current lane
                  data—price per mile on longer runs, or a flat price per trip on shorter ones. You see that market rate
                  before you quote, and if your bid comes in unusually high or low, the system flags it so you can
                  adjust with confidence. Because other carriers may be quoting the same load at the same time, a
                  strong, timely bid gives you the best shot at winning it.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>Can I negotiate the rate directly with the shipper?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  Yes. You and the shipper can negotiate directly through the platform for as long as you both
                  want—there is no broker in the middle setting the number for you. Just keep in mind that expedited
                  freight moves fast and other carriers may be bidding on the same load, so a shipper may book before a
                  long back-and-forth is finished.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>What are the insurance and authority requirements to join?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  To be activated you need active operating authority in good standing, a minimum of $1,000,000 in auto
                  liability and $100,000 in cargo coverage, and a clean FMCSA safety record. Carriers with an
                  'Unsatisfactory' or 'Conditional' safety rating are not eligible. We verify authority and insurance at
                  onboarding and re-check active insurance on an ongoing basis.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>What does the 8% platform fee actually cover?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  The 8% platform fee is your single, disclosed cost—there is no hidden broker spread stacked on top of
                  it. It covers your direct connection to shippers, market-rate data, load support from pickup to
                  delivery, billing and collections, payment processing, and paperwork handling. You see it upfront on
                  every load, so there are no surprise deductions.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>Do I still need a factoring company?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  No. With SuperFastPay you can be paid within 24 hours of uploading your POD—no invoicing, no separate
                  factoring company, and no chargeback for shipper non-payment once a load is completed properly and
                  approved.* Traditional factoring typically charges 2.5–5% plus per-invoice fees for the same speed.
                  *Standard exceptions apply, such as cargo claims, fraud, missing paperwork, or contract violations.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>How do you verify pickups and deliveries?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  Every pickup and delivery is confirmed with a one-time passcode (OTP) that verifies driver identity,
                  location, and time. This chain-of-custody step protects both you and the shipper, cuts out
                  double-brokering and misdelivery risk, and creates a clean digital record tied to your payment.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-question">
                <span>What equipment and load types do you support?</span>{' '}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>{' '}
              <div className="faq-answer">
                <p>
                  We're built for expedited cargo vans and sprinter vans first, and we also welcome larger expedited
                  equipment such as straight and box trucks. Typical freight is time-critical: same-day and next-day
                  expedite, JIT and line-down manufacturing runs, AOG and critical parts, and emergency recovery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="apply" className="section">
        <div className="container" style={{ maxWidth: '56rem' }}>
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Apply Now</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>
                Ready to Start
                <br />
                <span className="text-emerald">Hauling?</span>
              </h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '56ch', margin: '0 auto' }}>
                Create your carrier account on the Smart Expedite platform to start your application. You'll enter your
                MC/DOT details and equipment info, and our carrier relations team will review and get back to you within
                24 hours.
              </p>
            </div>
          </div>
          <div className="scroll-animate scale">
            <div className="card text-center" style={{ padding: '2.5rem 2rem' }}>
              <h3 style={{ marginBottom: '0.75rem' }}>Apply on the Smart Expedite Platform</h3>
              <p style={{ maxWidth: '52ch', margin: '0 auto 1.75rem' }}>
                Carrier onboarding — MC/DOT verification, insurance, equipment, and lane preferences — is handled
                securely on our platform. Create your carrier account to begin.
              </p>{' '}
              <a href="https://www.smartexpedite.app/" className="btn btn-primary">
                Create Carrier Account
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
