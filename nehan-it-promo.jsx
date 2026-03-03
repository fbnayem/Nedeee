import { useState, useEffect } from "react";

const packages = [
  {
    id: "business",
    name: "বিজনেস ওয়েবসাইট",
    nameEn: "Business Website",
    price: "১০,০০০",
    priceEn: "10,000",
    currency: "টাকা",
    icon: "💼",
    color: "#0EA5E9",
    gradient: "linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)",
    features: [
      { text: "আধুনিক ও প্রফেশনাল ডিজাইন", en: "Modern & Professional Design" },
      { text: "মোবাইল ও ডেস্কটপ রেসপন্সিভ", en: "Mobile & Desktop Responsive" },
      { text: "React.js + Next.js ফ্রেমওয়ার্ক", en: "React.js + Next.js Framework" },
      { text: "৫-৭ পেজ (Home, About, Services, Contact, etc.)", en: "5-7 Pages" },
      { text: "১ বছরের ডোমেইন (.com) ফ্রি", en: "1 Year Free Domain (.com)" },
      { text: "১ বছরের হোস্টিং ফ্রি", en: "1 Year Free Hosting" },
      { text: "SSL সার্টিফিকেট (HTTPS)", en: "SSL Certificate (HTTPS)" },
      { text: "SEO ফ্রেন্ডলি স্ট্রাকচার", en: "SEO Friendly Structure" },
      { text: "Google Maps ইন্টিগ্রেশন", en: "Google Maps Integration" },
      { text: "সোশ্যাল মিডিয়া লিংক", en: "Social Media Links" },
      { text: "কন্টাক্ট ফর্ম", en: "Contact Form" },
      { text: "৭ দিনের মধ্যে ডেলিভারি", en: "Delivery Within 7 Days" },
    ],
    best: false,
  },
  {
    id: "ecommerce",
    name: "ই-কমার্স ওয়েবসাইট",
    nameEn: "E-Commerce Website",
    price: "১৫,০০০",
    priceEn: "15,000",
    currency: "টাকা",
    icon: "🛒",
    color: "#8B5CF6",
    gradient: "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)",
    features: [
      { text: "সম্পূর্ণ অনলাইন শপ সিস্টেম", en: "Complete Online Shop System" },
      { text: "প্রোডাক্ট আপলোড ও ম্যানেজমেন্ট", en: "Product Upload & Management" },
      { text: "অর্ডার ও ইনভেন্টরি ম্যানেজমেন্ট", en: "Order & Inventory Management" },
      { text: "React.js + Node.js + Express.js", en: "React.js + Node.js + Express.js" },
      { text: "bKash / Nagad / SSLCommerz পেমেন্ট", en: "bKash / Nagad / SSLCommerz Payment" },
      { text: "১ বছরের ডোমেইন (.com) ফ্রি", en: "1 Year Free Domain (.com)" },
      { text: "১ বছরের হোস্টিং ফ্রি", en: "1 Year Free Hosting" },
      { text: "SSL সার্টিফিকেট (HTTPS)", en: "SSL Certificate (HTTPS)" },
      { text: "অ্যাডমিন ড্যাশবোর্ড", en: "Admin Dashboard" },
      { text: "কাস্টমার রিভিউ সিস্টেম", en: "Customer Review System" },
      { text: "মোবাইল ফ্রেন্ডলি ডিজাইন", en: "Mobile Friendly Design" },
      { text: "১০-১৪ দিনের মধ্যে ডেলিভারি", en: "Delivery Within 10-14 Days" },
    ],
    best: true,
  },
];

const techStack = [
  { name: "React.js", desc: "ফ্রন্টএন্ড", icon: "⚛️" },
  { name: "Next.js", desc: "ফুলস্ট্যাক", icon: "▲" },
  { name: "Node.js", desc: "ব্যাকএন্ড", icon: "🟢" },
  { name: "Express.js", desc: "API সার্ভার", icon: "⚡" },
  { name: "MongoDB", desc: "ডাটাবেস", icon: "🍃" },
];

const whyUs = [
  { icon: "🔧", title: "আধুনিক টেকনোলজি", desc: "WordPress নয় — React.js ও Node.js দিয়ে কাস্টম ডেভেলপমেন্ট" },
  { icon: "⚡", title: "সুপার ফাস্ট লোডিং", desc: "Next.js SSR/SSG দিয়ে লাইটনিং ফাস্ট পারফরম্যান্স" },
  { icon: "🔒", title: "সিকিউরিটি ফার্স্ট", desc: "SSL, সিকিউর API এবং ডাটা এনক্রিপশন" },
  { icon: "📱", title: "১০০% রেসপন্সিভ", desc: "মোবাইল, ট্যাবলেট ও ডেস্কটপে পারফেক্ট" },
  { icon: "🎯", title: "SEO অপ্টিমাইজড", desc: "Google-এ আপনার ওয়েবসাইট সহজে খুঁজে পাওয়া যাবে" },
  { icon: "🤝", title: "ফুল সাপোর্ট", desc: "ডেলিভারির পরেও গাইডলাইন ও টেকনিক্যাল সাপোর্ট" },
];

function AnimatedCounter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <span>{count.toLocaleString()}</span>;
}

export default function NehanITPromo() {
  const [activeTab, setActiveTab] = useState("business");
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const styles = {
    "@keyframes float": `
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
    `,
    "@keyframes pulse": `
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
      }
    `,
    "@keyframes slideUp": `
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `,
    "@keyframes gradientShift": `
      @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
    `,
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      color: "#E2E8F0",
      fontFamily: "'Segoe UI', 'Noto Sans Bengali', sans-serif",
      overflowX: "hidden",
    }}>
      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(14, 165, 233, 0.3); } 50% { box-shadow: 0 0 40px rgba(139, 92, 246, 0.5); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A0A0F; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
      `}</style>

      {/* Hero Section */}
      <div style={{
        position: "relative",
        padding: "60px 20px 40px",
        textAlign: "center",
        background: "radial-gradient(ellipse at top, rgba(14, 165, 233, 0.15) 0%, rgba(139, 92, 246, 0.08) 40%, transparent 70%)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}>
        {/* Decorative grid */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        <div style={{
          display: "inline-flex", alignItems: "center", gap: 12,
          background: "rgba(14, 165, 233, 0.1)",
          border: "1px solid rgba(14, 165, 233, 0.2)",
          borderRadius: 100, padding: "8px 20px", marginBottom: 24,
          animation: "slideUp 0.5s ease-out",
        }}>
          <span style={{ fontSize: 10, color: "#0EA5E9", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>
            🚀 Premium Web Solutions
          </span>
        </div>

        <div style={{
          animation: "slideUp 0.7s ease-out",
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}>
          <h1 style={{
            fontSize: "clamp(28px, 5vw, 48px)",
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: 8,
            background: "linear-gradient(135deg, #0EA5E9, #8B5CF6, #EC4899)",
            backgroundSize: "200% 200%",
            animation: "gradientShift 4s ease infinite",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            নেহান আইটি সল্যুশন
          </h1>
          <p style={{
            fontSize: "clamp(13px, 2.5vw, 16px)",
            color: "#94A3B8",
            letterSpacing: 3,
            textTransform: "uppercase",
            fontWeight: 600,
            marginBottom: 24,
          }}>
            Nehan IT Solution
          </p>
        </div>

        <p style={{
          fontSize: "clamp(15px, 3vw, 20px)",
          color: "#CBD5E1",
          maxWidth: 600,
          margin: "0 auto 16px",
          lineHeight: 1.7,
          animation: "slideUp 0.9s ease-out",
        }}>
          আমরা শুধু ওয়েবসাইট বানাই না —<br/>
          <span style={{ color: "#0EA5E9", fontWeight: 700 }}>আপনার ব্যবসার ডিজিটাল ভবিষ্যৎ তৈরি করি</span>
        </p>

        <p style={{
          fontSize: 13, color: "#64748B", maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.6,
          animation: "slideUp 1s ease-out",
        }}>
          সাশ্রয়ী মূল্যে প্রিমিয়াম কোয়ালিটি ওয়েবসাইট — React.js, Node.js ও আধুনিক টেকনোলজিতে তৈরি
        </p>

        {/* CTA */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", animation: "slideUp 1.1s ease-out" }}>
          <a href="tel:01821566036" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "linear-gradient(135deg, #0EA5E9, #2563EB)",
            color: "#fff", fontWeight: 700, fontSize: 15,
            padding: "14px 32px", borderRadius: 12, textDecoration: "none",
            boxShadow: "0 4px 20px rgba(14, 165, 233, 0.4)",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}>
            📞 কল করুন
          </a>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#E2E8F0", fontWeight: 600, fontSize: 15,
            padding: "14px 32px", borderRadius: 12,
          }}>
            📱 01821566036
          </div>
        </div>
      </div>

      {/* Tech Stack Strip */}
      <div style={{
        display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap",
        padding: "24px 20px",
        background: "rgba(255,255,255,0.02)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}>
        {techStack.map((tech, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 8, padding: "8px 14px",
            animation: `slideUp ${0.5 + i * 0.1}s ease-out`,
          }}>
            <span style={{ fontSize: 16 }}>{tech.icon}</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#E2E8F0" }}>{tech.name}</div>
              <div style={{ fontSize: 9, color: "#64748B" }}>{tech.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Packages Section */}
      <div style={{ padding: "48px 20px", maxWidth: 900, margin: "0 auto" }}>
        <h2 style={{
          textAlign: "center", fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 800,
          marginBottom: 8, color: "#F1F5F9",
        }}>
          আমাদের প্যাকেজসমূহ
        </h2>
        <p style={{ textAlign: "center", color: "#64748B", fontSize: 14, marginBottom: 36 }}>
          ডোমেইন + হোস্টিং + ডেভেলপমেন্ট — সব একসাথে
        </p>

        {/* Tab Switcher */}
        <div style={{
          display: "flex", gap: 4, justifyContent: "center", marginBottom: 32,
          background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 4,
          maxWidth: 400, margin: "0 auto 32px",
        }}>
          {packages.map(pkg => (
            <button key={pkg.id} onClick={() => setActiveTab(pkg.id)} style={{
              flex: 1, padding: "12px 16px", border: "none", borderRadius: 10,
              background: activeTab === pkg.id ? pkg.gradient : "transparent",
              color: activeTab === pkg.id ? "#fff" : "#94A3B8",
              fontWeight: 700, fontSize: 13, cursor: "pointer",
              transition: "all 0.3s ease",
              fontFamily: "inherit",
            }}>
              {pkg.icon} {pkg.nameEn}
            </button>
          ))}
        </div>

        {/* Active Package Card */}
        {packages.filter(p => p.id === activeTab).map(pkg => (
          <div key={pkg.id} style={{
            position: "relative",
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${pkg.color}33`,
            borderRadius: 20,
            padding: "36px 28px",
            maxWidth: 520,
            margin: "0 auto",
            animation: "slideUp 0.4s ease-out",
          }}>
            {pkg.best && (
              <div style={{
                position: "absolute", top: -12, right: 20,
                background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
                color: "#fff", fontSize: 11, fontWeight: 800,
                padding: "6px 16px", borderRadius: 20,
                letterSpacing: 1,
              }}>
                🔥 BEST VALUE
              </div>
            )}

            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <span style={{ fontSize: 48, display: "block", marginBottom: 12, animation: "float 3s ease-in-out infinite" }}>
                {pkg.icon}
              </span>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: "#F1F5F9", marginBottom: 4 }}>
                {pkg.name}
              </h3>
              <p style={{ fontSize: 13, color: "#64748B", marginBottom: 16 }}>{pkg.nameEn}</p>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 4 }}>
                <span style={{ fontSize: 14, color: "#64748B" }}>মাত্র</span>
                <span style={{
                  fontSize: 42, fontWeight: 900,
                  background: pkg.gradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>
                  {pkg.price}
                </span>
                <span style={{ fontSize: 16, color: "#94A3B8", fontWeight: 600 }}>{pkg.currency}</span>
              </div>
              <p style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>
                ডোমেইন + হোস্টিং ১ বছরের জন্য ফ্রি
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {pkg.features.map((f, i) => (
                <div key={i}
                  onMouseEnter={() => setHoveredFeature(`${pkg.id}-${i}`)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "10px 14px", borderRadius: 10,
                    background: hoveredFeature === `${pkg.id}-${i}` ? `${pkg.color}15` : "rgba(255,255,255,0.02)",
                    border: `1px solid ${hoveredFeature === `${pkg.id}-${i}` ? `${pkg.color}30` : "rgba(255,255,255,0.04)"}`,
                    transition: "all 0.2s ease",
                    animation: `slideUp ${0.3 + i * 0.05}s ease-out`,
                  }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 6,
                    background: `${pkg.color}20`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <span style={{ color: pkg.color, fontSize: 12, fontWeight: 900 }}>✓</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#E2E8F0" }}>{f.text}</div>
                    <div style={{ fontSize: 10, color: "#64748B" }}>{f.en}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}
      <div style={{
        padding: "48px 20px",
        background: "rgba(255,255,255,0.02)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{
            textAlign: "center", fontSize: "clamp(20px, 4vw, 28px)", fontWeight: 800,
            marginBottom: 8, color: "#F1F5F9",
          }}>
            🔒 কেন নেহান আইটি সল্যুশন?
          </h2>
          <p style={{ textAlign: "center", color: "#64748B", fontSize: 13, marginBottom: 36 }}>
            WordPress নয় — আমরা কোড করি React.js ও Node.js দিয়ে
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}>
            {whyUs.map((item, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 14, padding: "20px 18px",
                transition: "all 0.3s ease",
                animation: `slideUp ${0.4 + i * 0.1}s ease-out`,
              }}>
                <span style={{ fontSize: 28, display: "block", marginBottom: 10 }}>{item.icon}</span>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: "#E2E8F0", marginBottom: 6 }}>{item.title}</h4>
                <p style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Referral Bonus */}
      <div style={{ padding: "36px 20px", maxWidth: 600, margin: "0 auto" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(139, 92, 246, 0.1))",
          border: "1px solid rgba(14, 165, 233, 0.2)",
          borderRadius: 16, padding: "28px 24px", textAlign: "center",
          animation: "glow 3s ease-in-out infinite",
        }}>
          <span style={{ fontSize: 36, display: "block", marginBottom: 12 }}>🎁</span>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: "#F1F5F9", marginBottom: 8 }}>
            রেফারেল বোনাস — ১০% ডিসকাউন্ট!
          </h3>
          <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.7 }}>
            আপনি যদি একজন নতুন কাস্টমার রেফার করেন, তাহলে আপনার চলমান (Running)
            প্রজেক্টেই পাবেন <span style={{ color: "#0EA5E9", fontWeight: 700 }}>১০% ডিসকাউন্ট</span>
          </p>
        </div>
      </div>

      {/* Payment Notice */}
      <div style={{ padding: "0 20px 24px", maxWidth: 600, margin: "0 auto" }}>
        <div style={{
          background: "rgba(234, 179, 8, 0.08)",
          border: "1px solid rgba(234, 179, 8, 0.2)",
          borderRadius: 12, padding: "16px 20px",
          display: "flex", gap: 12, alignItems: "flex-start",
        }}>
          <span style={{ fontSize: 20, flexShrink: 0 }}>📌</span>
          <p style={{ fontSize: 12, color: "#EAB308", lineHeight: 1.7 }}>
            <strong>গুরুত্বপূর্ণ:</strong> কাজ শুরুর পূর্বে সম্পূর্ণ অগ্রিম পেমেন্ট গ্রহণ করা হয়,
            কারণ প্রতিটি প্রজেক্টে আমরা প্রিমিয়াম টেকনোলজি ও ডেডিকেটেড সময় বিনিয়োগ করি।
          </p>
        </div>
      </div>

      {/* Footer CTA */}
      <div style={{
        padding: "48px 20px",
        textAlign: "center",
        background: "radial-gradient(ellipse at bottom, rgba(139, 92, 246, 0.12) 0%, transparent 60%)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}>
        <h2 style={{ fontSize: "clamp(20px, 4vw, 28px)", fontWeight: 800, color: "#F1F5F9", marginBottom: 8 }}>
          আজই শুরু করুন! 🚀
        </h2>
        <p style={{ color: "#94A3B8", fontSize: 14, marginBottom: 28, maxWidth: 400, margin: "0 auto 28px" }}>
          আপনার ব্যবসাকে অনলাইনে শক্ত অবস্থানে নিতে এখনই যোগাযোগ করুন
        </p>

        <div style={{
          display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 16,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 20, padding: "28px 40px",
        }}>
          <div style={{
            fontSize: 14, fontWeight: 800,
            background: "linear-gradient(135deg, #0EA5E9, #8B5CF6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 1,
          }}>
            নেহান আইটি সল্যুশন
          </div>
          <a href="tel:01821566036" style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: "linear-gradient(135deg, #0EA5E9, #8B5CF6)",
            color: "#fff", fontWeight: 800, fontSize: 22,
            padding: "16px 40px", borderRadius: 14, textDecoration: "none",
            boxShadow: "0 4px 30px rgba(14, 165, 233, 0.3)",
            animation: "pulse 2s ease-in-out infinite",
          }}>
            📞 01821566036
          </a>
          <p style={{ fontSize: 11, color: "#64748B" }}>ইনবক্স করুন অথবা কল করুন — আমরা আপনার পাশে আছি</p>
        </div>

        <p style={{ color: "#334155", fontSize: 11, marginTop: 36 }}>
          © 2025 নেহান আইটি সল্যুশন | All Rights Reserved
        </p>
      </div>
    </div>
  );
}
