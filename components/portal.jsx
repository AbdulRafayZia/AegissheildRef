"use client";
import { useState, useEffect } from "react";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const T = {
  bg: "#0B1120", bgCard: "#111827", bgSide: "#0D1526",
  surface: "#1E293B", surfaceLight: "#273449",
  border: "rgba(200,159,62,0.12)", borderLight: "rgba(255,255,255,0.06)",
  gold: "#C89F3E", goldLight: "#E8C565", goldDim: "rgba(200,159,62,0.15)", goldGlow: "rgba(200,159,62,0.25)",
  w: "#F1F5F9", w70: "rgba(241,245,249,0.7)", w40: "rgba(241,245,249,0.4)",
  w15: "rgba(241,245,249,0.15)", w08: "rgba(241,245,249,0.08)",
  green: "#34D399", greenDim: "rgba(52,211,153,0.15)",
  red: "#FB7185", redDim: "rgba(251,113,133,0.15)",
  blue: "#60A5FA", blueDim: "rgba(96,165,250,0.15)",
  orange: "#FBBF24", orangeDim: "rgba(251,191,36,0.15)",
  purple: "#A78BFA", purpleDim: "rgba(167,139,250,0.15)",
  cyan: "#22D3EE",
};

const earningsData = [
  { month: "Oct", amount: 320 }, { month: "Nov", amount: 580 }, { month: "Dec", amount: 440 },
  { month: "Jan", amount: 720 }, { month: "Feb", amount: 890 }, { month: "Mar", amount: 1240 }, { month: "Apr", amount: 640 },
];
const trendData = [
  { week: "W1", referrals: 2, conversions: 1 }, { week: "W2", referrals: 4, conversions: 3 },
  { week: "W3", referrals: 3, conversions: 2 }, { week: "W4", referrals: 6, conversions: 5 },
  { week: "W5", referrals: 5, conversions: 4 }, { week: "W6", referrals: 8, conversions: 6 },
  { week: "W7", referrals: 4, conversions: 3 }, { week: "W8", referrals: 7, conversions: 5 },
];
const pieData = [
  { name: "ZEUS", value: 42, color: T.gold }, { name: "TALOS", value: 18, color: T.blue },
  { name: "ARGUS", value: 14, color: T.cyan }, { name: "OWL", value: 10, color: T.purple },
  { name: "Others", value: 16, color: T.w15 },
];
const products = [
  { code: "ZEUS", name: "ZEUS Bundle", desc: "Complete 11-service package", icon: "⚡", price: "$4,999", tag: "FLAGSHIP", refs: 8, earned: "$4,800", color: T.gold },
  { code: "TALOS", name: "TALOS", desc: "Security & Protection", icon: "🛡️", price: "$599", refs: 4, earned: "$288", color: "#EF4444" },
  { code: "DEMETER", name: "DEMETER", desc: "Growth & Nurture", icon: "🌱", price: "$499", refs: 1, earned: "$60", color: "#22C55E" },
  { code: "ARGUS", name: "ARGUS", desc: "Monitoring & Analytics", icon: "📊", price: "$449", refs: 3, earned: "$162", color: T.blue },
  { code: "OWL", name: "OWL", desc: "Knowledge & Intelligence", icon: "🦉", price: "$549", refs: 2, earned: "$132", color: T.purple },
  { code: "THEMIS", name: "THEMIS", desc: "Compliance & Governance", icon: "⚖️", price: "$499", refs: 0, earned: "$0", color: "#F97316" },
  { code: "DAEDALUS", name: "DAEDALUS", desc: "Design & Architecture", icon: "✏️", price: "$399", refs: 0, earned: "$0", color: "#14B8A6" },
  { code: "LYNCEUS", name: "LYNCEUS", desc: "Vision & Foresight", icon: "🔮", price: "$549", refs: 0, earned: "$0", color: "#818CF8" },
  { code: "PROMETHEUS", name: "PROMETHEUS", desc: "Innovation & Tech", icon: "🔥", price: "$599", refs: 0, earned: "$0", color: T.orange },
  { code: "HEPHAESTUS", name: "HEPHAESTUS", desc: "Build & Fabrication", icon: "🔨", price: "$449", refs: 0, earned: "$0", color: "#A78BFA" },
  { code: "MUSE", name: "MUSE", desc: "Creative & Content", icon: "🎨", price: "$399", refs: 0, earned: "$0", color: "#EC4899" },
  { code: "HERMES", name: "HERMES", desc: "Communication", icon: "📬", price: "$449", refs: 0, earned: "$0", color: T.cyan },
];
const activityItems = [
  { name: "Michael R.", product: "ZEUS", type: "purchase", amount: "$600", time: "2h ago" },
  { name: "Sarah K.", product: "TALOS", type: "purchase", amount: "$72", time: "2d ago" },
  { name: "David M.", product: "ARGUS", type: "signup", amount: "—", time: "3d ago" },
  { name: "Emma L.", product: "ZEUS", type: "purchase", amount: "$600", time: "1w ago" },
  { name: "James W.", product: "OWL", type: "signup", amount: "—", time: "1w ago" },
  { name: "Lisa T.", product: "ZEUS", type: "purchase", amount: "$600", time: "2w ago" },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(200,159,62,0.2);border-radius:3px}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes glow{0%,100%{box-shadow:0 0 20px rgba(200,159,62,0.08)}50%{box-shadow:0 0 35px rgba(200,159,62,0.2)}}
@keyframes livePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.85)}}
.fu{animation:fadeUp .5s ease-out forwards;opacity:0}
.ch{transition:all .25s ease}.ch:hover{transform:translateY(-2px);border-color:rgba(200,159,62,.25)!important;box-shadow:0 12px 40px rgba(0,0,0,.35)!important}
.gg{animation:glow 3s ease-in-out infinite}
.cb{transition:all .2s ease}.cb:hover{background:rgba(200,159,62,.12)!important;transform:scale(1.01)}
.ni{transition:all .15s ease;position:relative;cursor:pointer}.ni:hover{background:rgba(200,159,62,.07)}
.ni.on::before{content:'';position:absolute;left:0;top:6px;bottom:6px;width:3px;background:#C89F3E;border-radius:0 3px 3px 0}
.lp{animation:livePulse 2s ease-in-out infinite}
`;

const TT = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 14px", boxShadow: "0 8px 24px rgba(0,0,0,.5)" }}>
      <div style={{ fontSize: 11, color: T.w40, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ fontSize: 13, fontWeight: 600, color: p.color || T.gold }}>{p.name}: {p.value}</div>
      ))}
    </div>
  );
};

function Dashboard() {
  const stats = [
    { icon: "👥", label: "Total Referrals", value: "18", badge: "↑ 3", bt: "up", cd: T.blueDim },
    { icon: "⏳", label: "Pending", value: "4", badge: "awaiting", bt: "n", cd: T.orangeDim },
    { icon: "💰", label: "Total Earnings", value: "$2,847", badge: "↑ $640", bt: "up", cd: T.greenDim },
    { icon: "📈", label: "Conversion Rate", value: "82%", badge: "↑ 5%", bt: "up", cd: T.purpleDim },
    { icon: "🔗", label: "Link Clicks", value: "347", badge: "↑ 89", bt: "up", cd: "rgba(34,211,238,.15)" },
  ];
  return (
    <div style={{ padding: "28px 32px" }}>
      <div className="fu" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: T.w, fontFamily: "Outfit", letterSpacing: -.5 }}>Welcome back, <span style={{ color: T.gold }}>John</span></h1>
          <p style={{ fontSize: 13, color: T.w40, marginTop: 4 }}>Your referral performance at a glance</p>
        </div>
        <div style={{ padding: "8px 16px", borderRadius: 10, background: T.goldDim, border: `1px solid ${T.border}`, fontSize: 12, fontWeight: 600, color: T.gold }}>🏆 Gold Tier — 12% Commission</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14, marginBottom: 22 }}>
        {stats.map((s, i) => (
          <div key={s.label} className="fu ch" style={{ background: T.bgCard, borderRadius: 16, padding: "20px 18px", border: `1px solid ${T.borderLight}`, animationDelay: `${i * 60}ms`, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -20, right: -20, width: 70, height: 70, borderRadius: "50%", background: s.cd, filter: "blur(28px)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, background: s.cd, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>{s.icon}</div>
              <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 9px", borderRadius: 20, background: s.bt === "up" ? T.greenDim : T.orangeDim, color: s.bt === "up" ? T.green : T.orange }}>{s.badge}</span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: T.w, fontFamily: "Outfit", letterSpacing: -.5 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: T.w40, marginTop: 3, fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16, marginBottom: 18 }}>
        <div className="fu ch" style={{ background: T.bgCard, borderRadius: 16, padding: 22, border: `1px solid ${T.borderLight}`, animationDelay: "320ms" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <div><div style={{ fontSize: 15, fontWeight: 700, color: T.w, fontFamily: "Outfit" }}>Earnings Overview</div><div style={{ fontSize: 11, color: T.w40, marginTop: 2 }}>Monthly commission</div></div>
            <div style={{ padding: "5px 12px", borderRadius: 8, background: T.w08, fontSize: 11, color: T.w40 }}>7 months</div>
          </div>
          <ResponsiveContainer width="100%" height={195}>
            <AreaChart data={earningsData}>
              <defs><linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.gold} stopOpacity={.3} /><stop offset="100%" stopColor={T.gold} stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke={T.w08} />
              <XAxis dataKey="month" tick={{ fill: T.w40, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: T.w40, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip content={<TT />} />
              <Area type="monotone" dataKey="amount" stroke={T.gold} strokeWidth={2.5} fill="url(#gG)" name="Earned" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="fu ch" style={{ background: T.bgCard, borderRadius: 16, padding: 22, border: `1px solid ${T.borderLight}`, animationDelay: "380ms" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: T.w, fontFamily: "Outfit", marginBottom: 2 }}>Referrals by Product</div>
          <div style={{ fontSize: 11, color: T.w40, marginBottom: 8 }}>Distribution breakdown</div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={62} paddingAngle={3} dataKey="value" stroke="none">{pieData.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip content={<TT />} /></PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 4 }}>
            {pieData.map(p => (<div key={p.name} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: T.w40 }}><div style={{ width: 7, height: 7, borderRadius: 2, background: p.color }} />{p.name} {p.value}%</div>))}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="fu ch" style={{ background: T.bgCard, borderRadius: 16, padding: 22, border: `1px solid ${T.borderLight}`, animationDelay: "440ms" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: T.w, fontFamily: "Outfit", marginBottom: 2 }}>Referral Trend</div>
          <div style={{ fontSize: 11, color: T.w40, marginBottom: 14 }}>Clicks vs conversions (weekly)</div>
          <ResponsiveContainer width="100%" height={175}>
            <BarChart data={trendData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke={T.w08} />
              <XAxis dataKey="week" tick={{ fill: T.w40, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: T.w40, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<TT />} />
              <Bar dataKey="referrals" fill={T.w15} radius={[4, 4, 0, 0]} name="Clicks" />
              <Bar dataKey="conversions" fill={T.gold} radius={[4, 4, 0, 0]} name="Converted" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="fu ch" style={{ background: T.bgCard, borderRadius: 16, padding: 22, border: `1px solid ${T.borderLight}`, animationDelay: "500ms" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
            <div><div style={{ fontSize: 15, fontWeight: 700, color: T.w, fontFamily: "Outfit" }}>Recent Activity</div><div style={{ fontSize: 11, color: T.w40, marginTop: 2 }}>Latest events</div></div>
            <div style={{ fontSize: 11, color: T.gold, fontWeight: 600, cursor: "pointer" }}>{"View All →"}</div>
          </div>
          {activityItems.map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 10px", borderRadius: 9, background: i % 2 === 0 ? T.w08 : "transparent" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: a.type === "purchase" ? T.greenDim : T.orangeDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: a.type === "purchase" ? T.green : T.orange, fontWeight: 700 }}>{a.type === "purchase" ? "✓" : "○"}</div>
                <div><div style={{ fontSize: 12, fontWeight: 600, color: T.w }}>{a.name} <span style={{ color: T.w40, fontWeight: 400 }}>{"— " + a.product}</span></div><div style={{ fontSize: 10, color: T.w40 }}>{a.time}</div></div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 5, background: a.type === "purchase" ? T.greenDim : T.orangeDim, color: a.type === "purchase" ? T.green : T.orange }}>{a.type === "purchase" ? "Converted" : "Pending"}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: a.amount === "—" ? T.w40 : T.green, marginTop: 3 }}>{a.amount}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Catalog() {
  const [cp, setCp] = useState(null);
  const copy = c => { setCp(c); setTimeout(() => setCp(null), 1500); };
  return (
    <div style={{ padding: "28px 32px" }}>
      <div className="fu" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: T.w, fontFamily: "Outfit", letterSpacing: -.5 }}>Product Catalog</h1>
          <p style={{ fontSize: 13, color: T.w40, marginTop: 4 }}>Your code: <span style={{ color: T.gold, fontWeight: 700, fontFamily: "monospace", background: T.goldDim, padding: "2px 8px", borderRadius: 6 }}>AS7X9K2</span></p>
        </div>
        <button className="cb" style={{ background: T.goldDim, border: `1px solid ${T.border}`, borderRadius: 12, padding: "10px 20px", color: T.gold, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "DM Sans" }}>{"📋 Copy All Links"}</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 }}>
        {products.map((p, i) => (
          <div key={p.code} className="fu ch" style={{ background: T.bgCard, borderRadius: 16, padding: 22, border: p.code === "ZEUS" ? `1px solid ${T.border}` : `1px solid ${T.borderLight}`, animationDelay: `${i * 50}ms`, position: "relative", overflow: "hidden" }}>
            {p.code === "ZEUS" && <div style={{ position: "absolute", top: -30, right: -30, width: 100, height: 100, borderRadius: "50%", background: T.goldGlow, filter: "blur(40px)" }} />}
            {p.tag && <div style={{ position: "absolute", top: 12, right: 12, background: `linear-gradient(135deg,${T.gold},${T.goldLight})`, color: T.bg, fontSize: 9, fontWeight: 800, padding: "3px 10px", borderRadius: 6, letterSpacing: 1 }}>{p.tag}</div>}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: `${p.color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, border: `1px solid ${p.color}30` }}>{p.icon}</div>
              <div><div style={{ fontWeight: 700, fontSize: 16, color: T.w, fontFamily: "Outfit" }}>{p.name}</div><div style={{ fontSize: 12, color: T.w40 }}>{p.desc}</div></div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: p.color, fontFamily: "Outfit" }}>{p.price}</div>
              <div style={{ fontSize: 11, color: T.w40 }}>{p.refs} refs · {p.earned}</div>
            </div>
            <div style={{ background: T.w08, borderRadius: 8, padding: "8px 12px", fontSize: 11, color: T.w40, fontFamily: "monospace", marginBottom: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", border: `1px solid ${T.borderLight}` }}>{"aegisshield.com/...?ref=AS7X9K2&product=" + p.code.toLowerCase()}</div>
            <button onClick={() => copy(p.code)} className="cb" style={{ width: "100%", padding: "10px", border: `1px solid ${cp === p.code ? "rgba(52,211,153,.3)" : T.borderLight}`, borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "DM Sans", background: cp === p.code ? T.greenDim : T.surface, color: cp === p.code ? T.green : T.w70 }}>
              {cp === p.code ? "✓ Link Copied!" : "📋 Copy Referral Link"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Signup() {
  return (
    <div style={{ height: "100%", overflow: "auto", background: T.bg, position: "relative" }}>
      <div style={{ position: "absolute", top: "5%", left: "30%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(200,159,62,.05),transparent 70%)", filter: "blur(80px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 480, margin: "0 auto", padding: "40px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: T.gold, fontFamily: "Outfit", marginBottom: 4 }}>AEGIS SHIELD</div>
          <div style={{ fontSize: 11, color: T.w40, letterSpacing: 3, fontWeight: 600 }}>REFERRAL PROGRAM</div>
        </div>

        <div style={{ background: T.bgCard, borderRadius: 20, padding: 32, border: `1px solid ${T.border}`, marginBottom: 24, boxShadow: "0 0 30px rgba(200,159,62,0.08)" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: T.w, fontFamily: "Outfit", marginBottom: 4 }}>Create Your Partner Account</h2>
          <p style={{ fontSize: 13, color: T.w40, marginBottom: 24 }}>Start earning commissions by referring clients to Aegis Shield.</p>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.w70, marginBottom: 6 }}>Full Name</label>
            <input placeholder="John Smith" style={{ width: "100%", padding: "12px 14px", background: T.w08, border: `1px solid ${T.borderLight}`, borderRadius: 10, fontSize: 14, color: T.w, outline: "none", boxSizing: "border-box", fontFamily: "DM Sans" }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.w70, marginBottom: 6 }}>Email Address</label>
            <input placeholder="john@company.com" style={{ width: "100%", padding: "12px 14px", background: T.w08, border: `1px solid ${T.borderLight}`, borderRadius: 10, fontSize: 14, color: T.w, outline: "none", boxSizing: "border-box", fontFamily: "DM Sans" }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.w70, marginBottom: 6 }}>Phone Number</label>
            <input placeholder="+1 (555) 000-0000" style={{ width: "100%", padding: "12px 14px", background: T.w08, border: `1px solid ${T.borderLight}`, borderRadius: 10, fontSize: 14, color: T.w, outline: "none", boxSizing: "border-box", fontFamily: "DM Sans" }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: T.w70, marginBottom: 6 }}>Company (Optional)</label>
            <input placeholder="Company Inc." style={{ width: "100%", padding: "12px 14px", background: T.w08, border: `1px solid ${T.borderLight}`, borderRadius: 10, fontSize: 14, color: T.w, outline: "none", boxSizing: "border-box", fontFamily: "DM Sans" }} />
          </div>

          <button style={{ width: "100%", padding: "14px", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "DM Sans", letterSpacing: .5, marginTop: 4, background: `linear-gradient(135deg,${T.gold},${T.goldLight})`, color: T.bg }}>{"CREATE MY ACCOUNT →"}</button>
          <p style={{ textAlign: "center", margin: "14px 0 0", fontSize: 11, color: T.w40 }}>By signing up, you agree to our Terms & Conditions</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
          {[{ v: "5–15%", l: "Commission", i: "💰" }, { v: "12", l: "Products", i: "📦" }, { v: "Real-time", l: "Dashboard", i: "📊" }].map(s => (
            <div key={s.l} style={{ background: T.w08, borderRadius: 14, padding: 16, border: `1px solid ${T.borderLight}`, textAlign: "center" }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{s.i}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: T.gold, fontFamily: "Outfit" }}>{s.v}</div>
              <div style={{ fontSize: 11, color: T.w40, marginTop: 2 }}>{s.l}</div>
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: T.w40, letterSpacing: 2, marginBottom: 10, textAlign: "center" }}>REWARD TIERS</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
            {[{ n: "Bronze", c: "#CD7F32", r: "5%" }, { n: "Silver", c: "#A0A0A0", r: "8%" }, { n: "Gold", c: T.gold, r: "12%" }, { n: "Platinum", c: "#E5E4E2", r: "15%" }].map(t => (
              <div key={t.n} style={{ padding: "12px 8px", borderRadius: 10, background: T.w08, border: `1px solid ${T.borderLight}`, textAlign: "center" }}>
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: t.c, margin: "0 auto 5px", boxShadow: `0 0 8px ${t.c}40` }} />
                <div style={{ fontSize: 11, fontWeight: 700, color: T.w }}>{t.n}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: t.c, fontFamily: "Outfit" }}>{t.r}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", t: "Sign Up", d: "Create your free referral account in under a minute. No fees.", i: "✍️" },
    { n: "02", t: "Get Links", d: "Access unique referral links for all 12 products.", i: "🔗" },
    { n: "03", t: "Share", d: "Share links via email, social media, or conversations.", i: "📣" },
    { n: "04", t: "Earn", d: "They get a discount, you earn a commission. Everyone wins.", i: "💸" },
  ];
  return (
    <div style={{ padding: "28px 32px" }}>
      <div className="fu" style={{ textAlign: "center", marginBottom: 36, padding: "36px 0" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: T.gold, letterSpacing: 4, marginBottom: 12 }}>HOW IT WORKS</div>
        <h1 style={{ fontSize: 34, fontWeight: 900, color: T.w, fontFamily: "Outfit", lineHeight: 1.15 }}>Four Steps to Start <span style={{ color: T.gold }}>Earning</span></h1>
        <p style={{ fontSize: 14, color: T.w40, marginTop: 10, maxWidth: 460, marginLeft: "auto", marginRight: "auto" }}>Earn money by recommending Aegis Shield. Simple, transparent, rewarding.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {steps.map((s, i) => (
          <div key={s.n} className="fu ch" style={{ background: T.bgCard, borderRadius: 16, padding: 24, border: `1px solid ${T.borderLight}`, textAlign: "center", position: "relative", overflow: "hidden", animationDelay: `${i * 80}ms` }}>
            <div style={{ position: "absolute", top: 8, left: 14, fontSize: 48, fontWeight: 900, color: T.w08, fontFamily: "Outfit" }}>{s.n}</div>
            <div style={{ fontSize: 40, marginBottom: 14 }}>{s.i}</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: T.w, fontFamily: "Outfit", marginBottom: 8 }}>{s.t}</div>
            <div style={{ fontSize: 13, color: T.w40, lineHeight: 1.5 }}>{s.d}</div>
            {i < 3 && <div style={{ position: "absolute", right: -12, top: "50%", fontSize: 16, color: T.gold, transform: "translateY(-50%)" }}>{"→"}</div>}
          </div>
        ))}
      </div>
      <div className="fu" style={{ background: T.bgCard, borderRadius: 16, padding: 28, border: `1px solid ${T.borderLight}`, marginBottom: 22, animationDelay: "350ms" }}>
        <div style={{ textAlign: "center", marginBottom: 22 }}><div style={{ fontSize: 19, fontWeight: 800, color: T.w, fontFamily: "Outfit" }}>Reward Tiers</div><div style={{ fontSize: 13, color: T.w40, marginTop: 4 }}>The more you refer, the more everyone earns</div></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {[{ n: "Bronze", r: "0–4", cm: "5%", dc: "5%", c: "#CD7F32" }, { n: "Silver", r: "5–9", cm: "8%", dc: "8%", c: "#A0A0A0" }, { n: "Gold", r: "10–24", cm: "12%", dc: "10%", c: T.gold, on: true }, { n: "Platinum", r: "25+", cm: "15%", dc: "12%", c: "#E5E4E2" }].map(t => (
            <div key={t.n} style={{ borderRadius: 14, padding: 22, textAlign: "center", background: t.on ? T.goldDim : T.w08, border: t.on ? `2px solid ${T.gold}` : `1px solid ${T.borderLight}`, position: "relative" }}>
              {t.on && <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", background: T.gold, color: T.bg, fontSize: 9, fontWeight: 800, padding: "2px 10px", borderRadius: 6, letterSpacing: 1 }}>YOUR TIER</div>}
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${t.c}20`, margin: "0 auto 10px", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 16, height: 16, borderRadius: "50%", background: t.c, boxShadow: `0 0 12px ${t.c}50` }} /></div>
              <div style={{ fontSize: 18, fontWeight: 800, color: T.w, fontFamily: "Outfit" }}>{t.n}</div>
              <div style={{ fontSize: 11, color: T.w40, marginBottom: 14 }}>{t.r} referrals</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
                <div><div style={{ fontSize: 9, color: T.w40, letterSpacing: .5 }}>EARN</div><div style={{ fontSize: 22, fontWeight: 900, color: T.green, fontFamily: "Outfit" }}>{t.cm}</div></div>
                <div style={{ width: 1, background: T.w08 }} />
                <div><div style={{ fontSize: 9, color: T.w40, letterSpacing: .5 }}>DISCOUNT</div><div style={{ fontSize: 22, fontWeight: 900, color: T.blue, fontFamily: "Outfit" }}>{t.dc}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="fu" style={{ background: T.greenDim, borderRadius: 16, padding: 24, border: "1px solid rgba(52,211,153,.2)", animationDelay: "450ms" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}><span style={{ fontSize: 20 }}>💡</span><span style={{ fontSize: 15, fontWeight: 700, color: T.green, fontFamily: "Outfit" }}>Example Earning</span></div>
        <p style={{ fontSize: 14, color: T.w70, lineHeight: 1.6 }}>A <strong style={{ color: T.gold }}>Gold-tier</strong> partner refers someone who buys <strong style={{ color: T.w }}>ZEUS at $4,999</strong>. Buyer pays <strong style={{ color: T.blue }}>$4,499 (10% off)</strong>, partner earns <strong style={{ color: T.green }}>$540 (12%)</strong>.</p>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 60000); return () => clearInterval(t); }, []);

  const nav = [
    { id: "dashboard", l: "Dashboard", i: "📊" },
    { id: "catalog", l: "Products", i: "📦" },
    { id: "howitworks", l: "How It Works", i: "💡" },
    { id: "signup", l: "Signup Page", i: "✍️" },
  ];

  if (page === "signup") return (
    <><style>{CSS}</style>
    <div style={{ fontFamily: "'DM Sans',sans-serif", height: "100vh", background: T.bg }}>
      <div style={{ position: "absolute", top: 16, left: 16, zIndex: 10 }}>
        <button onClick={() => setPage("dashboard")} style={{ background: T.w08, border: `1px solid ${T.borderLight}`, borderRadius: 10, padding: "8px 16px", color: T.w70, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "DM Sans" }}>{"← Back to Portal"}</button>
      </div>
      <Signup />
    </div></>
  );

  return (
    <><style>{CSS}</style>
    <div style={{ fontFamily: "'DM Sans',sans-serif", height: "100vh", display: "flex", background: T.bg }}>
      <div style={{ width: 230, background: T.bgSide, borderRight: `1px solid ${T.borderLight}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "24px 20px 20px", borderBottom: `1px solid ${T.borderLight}` }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: T.gold, fontFamily: "Outfit", letterSpacing: -.5 }}>AEGIS SHIELD</div>
          <div style={{ fontSize: 9, color: T.w40, letterSpacing: 3, marginTop: 2, fontWeight: 600 }}>REFERRAL PORTAL</div>
        </div>
        <div style={{ padding: "14px 10px", flex: 1 }}>
          {nav.map(n => (
            <div key={n.id} onClick={() => setPage(n.id)} className={`ni ${page === n.id ? "on" : ""}`}
              style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 14px", borderRadius: 10, marginBottom: 3, background: page === n.id ? T.goldDim : "transparent" }}>
              <span style={{ fontSize: 15 }}>{n.i}</span>
              <span style={{ fontSize: 13, fontWeight: page === n.id ? 700 : 500, color: page === n.id ? T.gold : T.w40 }}>{n.l}</span>
            </div>
          ))}
        </div>
        <div style={{ padding: "14px 14px 18px" }}>
          <div style={{ background: T.goldDim, borderRadius: 14, padding: 16, border: `1px solid ${T.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg,${T.gold},${T.goldLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 12, color: T.bg }}>JS</div>
              <div><div style={{ fontSize: 12, fontWeight: 700, color: T.w }}>John Smith</div><div style={{ fontSize: 10, color: T.gold, fontWeight: 600 }}>Gold Partner</div></div>
            </div>
            <div style={{ fontSize: 10, color: T.w40, marginBottom: 5 }}>{"Next: Platinum (25)"}</div>
            <div style={{ height: 5, background: T.w08, borderRadius: 3, overflow: "hidden" }}><div style={{ height: "100%", width: "72%", background: `linear-gradient(90deg,${T.gold},${T.goldLight})`, borderRadius: 3 }} /></div>
            <div style={{ fontSize: 10, color: T.gold, marginTop: 4, fontWeight: 600 }}>18 / 25 referrals</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ padding: "12px 32px", borderBottom: `1px solid ${T.borderLight}`, display: "flex", justifyContent: "space-between", alignItems: "center", background: T.bgCard }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div className="lp" style={{ width: 7, height: 7, borderRadius: "50%", background: T.green, boxShadow: `0 0 8px ${T.green}60` }} /><span style={{ fontSize: 12, color: T.w40 }}>Portal Active</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 12, color: T.w40 }}>{time.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</span>
            <div style={{ width: 1, height: 14, background: T.borderLight }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: T.gold, padding: "4px 12px", borderRadius: 8, background: T.goldDim }}>{"🏆 Gold Tier"}</span>
          </div>
        </div>
        {page === "dashboard" && <Dashboard />}
        {page === "catalog" && <Catalog />}
        {page === "howitworks" && <HowItWorks />}
      </div>
    </div></>
  );
}