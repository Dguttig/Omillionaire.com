import { useState, useEffect, useRef } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const FRAMEWORK_DATA = {
  kyc: {
    title: "Mandatory KYC & AML Protocol",
    desc: "Anonymous purchases are strictly prohibited for digital goods capable of being transferred to high-risk platforms.",
    items: [
      "Full Name, DOB, and validated Email required pre-checkout.",
      "Integration with real-time sanctions and PEP screening APIs.",
      "Device fingerprinting to prevent multi-account abuse."
    ]
  },
  transparency: {
    title: "Absolute Merchant Transparency",
    desc: "The PSP must see exactly what the user is buying and where it originates. No obfuscation.",
    items: [
      "Clear display of 'Voucher Galaxy' as Merchant of Record.",
      "Explicit, mandatory checkbox agreeing to 'No Refund' policy for digital goods.",
      "No direct iframing of third-party lottery/gaming domains."
    ]
  },
  security: {
    title: "Secure Tokenization & 3DS",
    desc: "Payment data must never touch the merchant server. Shift liability dynamically.",
    items: [
      "Utilize PSP Hosted Fields (iFrames) for PAN and CVC collection.",
      "Dynamic 3D Secure 2.0 routing based on IP and BIN risk scoring.",
      "Strict HTTPS/TLS 1.3 enforcement across all API endpoints."
    ]
  },
  limits: {
    title: "Velocity & Geo-Fencing",
    desc: "Prevent card testing and cross-border regulatory breaches automatically.",
    items: [
      "Hard blocks on IPs originating from restricted jurisdictions (e.g., US, FATF blacklists).",
      "Transaction velocity limits per User ID and per BIN (e.g., max 3/day).",
      "Amount limits capped per tier of KYC verified."
    ]
  }
};

const RADAR_DATA = [
  { subject: "KYC Collection", current: 2, nuvei: 10 },
  { subject: "AML Screening", current: 1, nuvei: 10 },
  { subject: "Transparency", current: 3, nuvei: 9 },
  { subject: "3DS Routing", current: 4, nuvei: 10 },
  { subject: "Velocity Limits", current: 2, nuvei: 8 },
  { subject: "Clear T&Cs", current: 5, nuvei: 10 }
];

const BAR_DATA = [
  { name: "ID Verification", legacy: 0, newArch: 3 },
  { name: "Fraud Endpoints", legacy: 1, newArch: 4 },
  { name: "Payment Tokens", legacy: 0, newArch: 1 },
  { name: "Auto Block Rules", legacy: 2, newArch: 8 }
];

const TABS = [
  { id: "executive-summary", label: "📋 Executive Summary" },
  { id: "gap-analysis", label: "📊 Gap Analysis" },
  { id: "nuvei-framework", label: "🔒 Nuvei Framework" },
  { id: "new-architecture", label: "⚙️ New Architecture" },
  { id: "interactive-demo", label: "💻 Compliant Demo", highlight: true }
];

function ComplianceDemo() {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(10);
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [nat, setNat] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [paying, setPaying] = useState(false);
  const [displayName, setDisplayName] = useState("");

  function handleKYC(e) {
    e.preventDefault();
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setDisplayName(name);
      setStep(3);
    }, 1200);
  }

  function handlePay() {
    setPaying(true);
    setTimeout(() => setStep(4), 1500);
  }

  function reset() {
    setStep(1);
    setAmount(10);
    setName("");
    setDob("");
    setNat("");
    setPaying(false);
    setDisplayName("");
  }

  const indicatorClass = (s) => `flex-1 text-center py-3 text-sm font-bold border-b-2 transition-colors ${step >= s ? "border-emerald-500 text-emerald-600" : "border-transparent text-slate-400"}`;

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
      <div className="bg-slate-900 p-6 text-center text-white relative">
        <div className="absolute top-4 right-4 text-xs font-mono bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded border border-emerald-500/30">
          Nuvei Compliant Mode
        </div>
        <div className="text-4xl mb-2">🌐</div>
        <h4 className="font-bold text-xl tracking-wide">Voucher Galaxy</h4>
        <p className="text-slate-400 text-sm mt-1">Authorized Reseller Portal</p>
      </div>
      {step <= 3 && (
        <div className="flex border-b border-slate-100">
          <div className={indicatorClass(1)}>1. Select</div>
          <div className={indicatorClass(2)}>2. Verify</div>
          <div className={indicatorClass(3)}>3. Pay</div>
        </div>
      )}
      <div className="p-6 min-h-[400px] bg-slate-50 flex flex-col">
        {step === 1 && (
          <div className="flex flex-col h-full">
            <h5 className="font-bold text-slate-800 mb-4">Select Digital Certificate</h5>
            <div className="space-y-3 mb-6">
              {[{ value: 10, label: "Standard Green Voucher", sub: "Includes 1 entry to associated programs" }, { value: 50, label: "Premium Galaxy Voucher", sub: "Includes 5 entries + bonus" }].map(opt => (
                <label key={opt.value} className="block cursor-pointer">
                  <input type="radio" name="voucher" className="sr-only peer" checked={amount === opt.value} onChange={() => setAmount(opt.value)} readOnly />
                  <div className={`p-4 rounded-xl border-2 transition-all flex justify-between items-center ${amount === opt.value ? "border-emerald-500 bg-emerald-50" : "border-slate-200 hover:bg-slate-100"}`}> <div> <div className="font-bold text-slate-800">{opt.label}</div> <div className="text-xs text-slate-500">{opt.sub}</div> </div> <div className="font-bold text-lg text-emerald-600">${opt.value}.00</div></div>
                </label>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 mb-3 text-center">By proceeding, you agree to our Terms of Service.</p>
            <button onClick={() => setStep(2)} className="mt-auto w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all flex justify-center items-center gap-2 shadow-lg"> Continue to Verification → </button>
          </div>
        )}
        {step === 2 && (
          <form onSubmit={handleKYC} className="flex flex-col h-full">
            <div className="bg-blue-50 border border-blue-200 text-blue-800 text-xs p-3 rounded-lg mb-4 flex items-start gap-2">
              <span className="mt-0.5">ℹ</span> <p>Regulatory requirement: We must verify your identity before processing digital goods. This is a one-time process.</p>
            </div>
            <div className="space-y-4 flex-1">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Full Legal Name</label>
                <input required value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none text-sm" placeholder="As it appears on ID" />
              </div>
              <div className="flex gap-4">
                <div className="w-1/2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">Date of Birth</label>
                  <input type="date" required value={dob} onChange={e => setDob(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none text-sm text-slate-700" />
                </div>
                <div className="w-1/2">
                  <label className="block text-xs font-bold text-slate-600 mb-1">Nationality</label>
                  <select required value={nat} onChange={e => setNat(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none text-sm bg-white text-slate-700">
                    <option value="">Select...</option>
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="CA">Canada</option>
                    <option value="AE">United Arab Emirates</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-white border border-slate-300 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-50 transition-all">Back</button>
              <button type="submit" disabled={verifying} className="w-2/3 bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition-all flex justify-center items-center gap-2 shadow-lg disabled:opacity-80"> {verifying ? <span className="animate-spin">⏳</span> : "Verify & Proceed"} </button>
            </div>
          </form>
        )}
        {step === 3 && (
          <div className="flex flex-col h-full">
            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg mb-5 flex justify-between items-center">
              <div>
                <div className="text-xs text-emerald-800 font-bold flex items-center gap-1">✔ Identity Verified</div>
                <div className="text-sm font-semibold text-slate-800">{displayName}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500">Total Due</div>
                <div className="text-xl font-extrabold text-slate-900">${amount}.00</div>
              </div>
            </div>
            <div className="border border-slate-200 bg-white rounded-xl p-4 mb-4 relative">
              <div className="absolute top-2 right-2 text-xs text-slate-400 flex items-center gap-1">🔒 Secure PSP iframe</div>
              <label className="block text-xs font-bold text-slate-600 mb-3 mt-1">Payment Details</label>
              <div className="space-y-3">
                <div className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-slate-400 font-mono text-sm tracking-widest flex justify-between">
                  <span>**** **** **** 4242</span>
                  <span className="text-blue-500">💳</span>
                </div>
                <div className="flex gap-3">
                  <div className="w-1/2 px-3 py-2 bg-slate-50 border border-slate-200 rounded text-slate-400 font-mono text-sm">MM/YY</div>
                  <div className="w-1/2 px-3 py-2 bg-slate-50 border border-slate-200 rounded text-slate-400 font-mono text-sm">CVC</div>
                </div>
              </div>
            </div>
            <button onClick={handlePay} disabled={paying} className="mt-auto w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all flex justify-center items-center gap-2 shadow-lg disabled:opacity-80"> {paying ? <><span className="animate-spin">⏳</span> Processing...</> : <>🔒 Authorize Payment</>} </button>
          </div>
        )}
        {step === 4 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center text-4xl mb-4 border-4 border-white">✔</div>
            <h4 className="text-2xl font-bold text-slate-800 mb-2">Payment Successful</h4>
            <p className="text-slate-500 text-sm mb-6 max-w-[250px]">Your voucher has been issued and linked to your verified profile.</p>
            <div className="bg-slate-50 w-full p-4 rounded-lg border border-slate-200 font-mono text-xs text-slate-600 mb-6"> TXN_ID: <span className="text-slate-900 font-bold">NUV-9823-XYZ</span><br /> Risk Score: <span className="text-emerald-600 font-bold">0.02 (Low)</span> </div>
            <button onClick={reset} className="text-slate-500 text-sm font-bold hover:text-slate-800 underline">Start Over</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VoucherGalaxy() {
  const [activeTab, setActiveTab] = useState("executive-summary");
  const [frameworkKey, setFrameworkKey] = useState("kyc");
  const [frameworkVisible, setFrameworkVisible] = useState(true);

  function switchFramework(key) {
    setFrameworkVisible(false);
    setTimeout(() => {
      setFrameworkKey(key);
      setFrameworkVisible(true);
    }, 200);
  }

  const fw = FRAMEWORK_DATA[frameworkKey];

  return (
    <div className="flex flex-col md:flex-row min-h-screen font-sans bg-slate-50 text-slate-900">
      <nav className="w-full md:w-64 bg-slate-900 text-slate-300 md:fixed md:h-screen flex flex-col shadow-xl z-20">
        <div className="p-6 bg-slate-950 flex items-center gap-3">
          <span className="text-2xl text-emerald-400">🚀</span>
          <h1 className="text-xl font-bold text-white tracking-tight">Voucher Galaxy</h1>
        </div>
        <div className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"> Redesign & Compliance </div>
        <ul className="flex-1 px-4 space-y-2 overflow-y-auto">
          {TABS.map(tab => (
            <li key={tab.id}>
              <button onClick={() => setActiveTab(tab.id)} className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 text-sm ${tab.highlight ? `border ${activeTab === tab.id ? "bg-emerald-800/50 border-emerald-600/60 text-emerald-300" : "bg-emerald-900/30 border-emerald-800/50 text-emerald-400 hover:bg-emerald-900/50"}` : activeTab === tab.id ? "bg-slate-800 text-white font-semibold" : "hover:bg-slate-800 text-slate-300"}`}> {tab.label} </button>
            </li>
          ))}
        </ul>
        <div className="p-6 border-t border-slate-800 text-xs text-slate-500"> Internal PSP Onboarding Report<br />Strictly Confidential </div>
      </nav>
      <main className="flex-1 md:ml-64 p-6 md:p-10 lg:p-14 overflow-y-auto">
        <header className="mb-12 border-b border-slate-200 pb-8">
          <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold tracking-wide uppercase mb-4"> Strategic Assessment </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight"> Platform Remediation & PSP Alignment </h2>
          <p className="text-lg text-slate-600 max-w-3xl leading-relaxed"> A comprehensive architectural teardown and rebuild strategy for <span className="font-semibold">Voucher Galaxy</span>, aimed at achieving 100% compliance for onboarding with Tier-1 Payment Service Providers (PSPs) like Nuvei. The focus is resolving high-risk flags associated with indirect gaming/lottery payments (e.g., O! Millionaire). </p>
        </header>
        {activeTab === "executive-summary" && (
          <section className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2"> 🔍 Context & Objectives </h3>
            <p className="text-slate-600 mb-6 leading-relaxed"> This section outlines the primary business challenge. Voucher resellers operating adjacent to high-risk sectors (like international lotteries or sweepstakes) face stringent underwriting. The current Voucher Galaxy platform lacks the necessary structural segregation, data collection (KYC), and transparent user journey required by Nuvei's risk and compliance divisions. </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{
              [{ color: "rose", icon: "⚠️", title: "The Problem", body: "Current flow obscures the ultimate beneficiary, lacks basic KYC, and triggers Anti-Money Laundering (AML) flags during standard PSP automated reviews." }, { color: "amber", icon: "📜", title: "The Requirement", body: "Tier-1 PSPs require absolute transparency: clear terms, user identity verification (Level 1 KYC minimum), 3D Secure 2.0 implementation, and strict geo-fencing." }, { color: "emerald", icon: "🎯", title: "The Solution", body: "Re-architect the frontend into a gated SPA. Enforce mandatory user profiles, integrate a seamless KYC API pre-checkout, and utilize hosted PSP fields." }]
              .map(card => (
                <div key={card.title} className={`bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-${card.color}-500`}> <div className="text-2xl mb-2">{card.icon}</div> <h4 className="font-bold text-slate-800 mb-2">{card.title}</h4> <p className="text-sm text-slate-600">{card.body}</p> </div>
              ))}
            </div>
          </section>
        )}
        {activeTab === "gap-analysis" && (
          <section className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2"> 📉 Compliance Gap Analysis </h3>
            <p className="text-slate-600 mb-8 leading-relaxed"> Our analysis compares the current state of Voucher Galaxy against the baseline underwriting requirements of Nuvei for digital goods/voucher merchants. </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <ResponsiveContainer width="100%" height={360}>
                  <RadarChart data={RADAR_DATA} margin={{ top: 16, right: 24, bottom: 16, left: 24 }}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fontWeight: 600, fill: "#475569" }} />
                    <Radar name="Current Website" dataKey="current" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.2} strokeWidth={2} />
                    <Radar name="Nuvei Standard" dataKey="nuvei" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={2} />
                    <Legend />
                    <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: 8, color: "#fff", fontSize: 12 }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-5">{
                [{ label: "Identity Verification (KYC)", badge: "Critical Risk", badgeColor: "bg-rose-100 text-rose-700", barColor: "bg-rose-500", pct: "20%" }, { label: "Merchant Transparency", badge: "High Risk", badgeColor: "bg-amber-100 text-amber-700", barColor: "bg-amber-500", pct: "40%" }, { label: "Payment Security (3DS)", badge: "Moderate Risk", badgeColor: "bg-emerald-100 text-emerald-700", barColor: "bg-emerald-500", pct: "60%" }]
                .map(item => (
                  <div key={item.label} className="bg-slate-50 p-5 rounded-xl border border-slate-200"> <div className="flex items-center justify-between mb-2"> <h4 className="font-bold text-slate-800">{item.label}</h4> <span className={`text-xs font-bold px-2 py-1 rounded ${item.badgeColor}`}>{item.badge}</span> </div> <div className="w-full bg-slate-200 rounded-full h-2"> <div className={`${item.barColor} h-2 rounded-full`} style={{ width: item.pct }} /> </div> </div>
                ))}
              </div>
            </div>
          </section>
        )}
        {activeTab === "nuvei-framework" && (
          <section className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2"> 📑 Target PSP Framework </h3>
            <p className="text-slate-600 mb-8 leading-relaxed"> To achieve seamless onboarding and operation, the website must structurally enforce these four pillars. </p>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/3 flex flex-col gap-3">{
                [{ key: "kyc", label: "1. Mandatory KYC & AML" }, { key: "transparency", label: "2. Absolute Transparency" }, { key: "security", label: "3. Secure Tokenization" }, { key: "limits", label: "4. Velocity & Geo-Limits" }]
                .map(btn => (
                  <button key={btn.key} onClick={() => switchFramework(btn.key)} className={`text-left p-4 rounded-xl font-bold transition-all ${frameworkKey === btn.key ? "bg-white border-2 border-emerald-500 text-slate-800 shadow-sm" : "bg-white border border-slate-200 text-slate-600 hover:border-emerald-300"}`}> {btn.label} </button>
                ))}
              </div>
              <div className="w-full md:w-2/3 bg-slate-900 rounded-2xl p-8 text-slate-300 shadow-inner min-h-[300px] transition-opacity duration-200" style={{ opacity: frameworkVisible ? 1 : 0 }}>
                <h4 className="text-2xl font-bold text-white mb-4">{fw.title}</h4>
                <p className="mb-6 text-slate-400">{fw.desc}</p>
                <ul className="space-y-3">{
                  fw.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3"> <span className="text-emerald-400 mt-0.5 shrink-0">✔</span> {item} </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
        {activeTab === "new-architecture" && (
          <section className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2"> 🗂 Compliant Architecture Flow </h3>
            <p className="text-slate-600 mb-8 leading-relaxed"> The updated architecture inserts a strict compliance validation layer <em>before</em> any payment gateway is initialized. </p>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 overflow-x-auto mb-8">
              <div className="min-w-[760px] flex items-center justify-between gap-2 relative">
                <div className="w-40 bg-white p-4 rounded-xl border-2 border-slate-300 text-center shadow-sm shrink-0"> <div className="text-3xl mb-1">👤</div> <h5 className="font-bold text-slate-800 text-sm">User</h5> <p className="text-xs text-slate-500">Initiates Purchase</p> </div>
                <div className="flex-1 flex flex-col items-center gap-1"> <div className="h-0.5 w-full bg-slate-300" /> <div className="w-2 h-2 border-t-2 border-r-2 border-slate-400 rotate-45 ml-auto" /> </div>
                <div className="w-52 bg-amber-50 p-4 rounded-xl border-2 border-amber-300 text-center shadow-sm shrink-0 relative"> <div className="text-3xl mb-1">🔍</div> <h5 className="font-bold text-amber-900 text-sm">Compliance Layer</h5> <p className="text-xs text-amber-700 font-semibold">KYC & AML Check</p> <div className="mt-2 bg-white text-[10px] border border-amber-200 p-1.5 rounded shadow text-amber-800"> Checks Velocity Limits & Sanctions API </div>
                </div>
                <div className="flex-1 flex flex-col items-center gap-1"> <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded mb-1">Approved</span> <div className="h-0.5 w-full bg-emerald-400" /> <div className="w-2 h-2 border-t-2 border-r-2 border-emerald-500 rotate-45 ml-auto" /> </div>
                <div className="w-52 bg-slate-900 p-4 rounded-xl border-2 border-slate-700 text-center shadow-md shrink-0"> <div className="text-3xl mb-1">💳</div> <h5 className="font-bold text-white text-sm">Nuvei Gateway</h5> <p className="text-xs text-slate-400">Hosted Fields & 3DS2</p> </div>
                <div className="flex-1 flex flex-col items-center gap-1"> <div className="h-0.5 w-full bg-blue-400" /> <div className="w-2 h-2 border-t-2 border-r-2 border-blue-500 rotate-45 ml-auto" /> </div>
                <div className="w-40 bg-blue-50 p-4 rounded-xl border-2 border-blue-300 text-center shadow-sm shrink-0"> <div className="text-3xl mb-1">🎟</div> <h5 className="font-bold text-blue-900 text-sm">Voucher Issued</h5> <p className="text-xs text-blue-700">Sent via Email</p> </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h4 className="font-bold text-slate-800 mb-4">Architecture Highlights vs Legacy System</h4>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={BAR_DATA} margin={{ top: 4, right: 16, bottom: 4, left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "none", borderRadius: 8, color: "#fff", fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="legacy" name="Legacy System" fill="#cbd5e1" radius={[4,4,0,0]} />
                  <Bar dataKey="newArch" name="New Architecture" fill="#6366f1" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}
        {activeTab === "interactive-demo" && (
          <section className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2"> ✨ Fully Compliant Re-build Demo </h3>
            <p className="text-slate-600 mb-8 leading-relaxed max-w-2xl"> Experience the redesigned frontend widget. This component demonstrates the mandatory user flow required by PSPs: Product Selection → Hard KYC Gate → Secure Tokenized Checkout. No payment gateway is loaded until KYC is validated. </p>
            <ComplianceDemo />
          </section>
        )}
      </main>
    </div>
  );
}