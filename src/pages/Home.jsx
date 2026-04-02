import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Hammer, Building, ArrowRight, ShieldCheck, Clock, Users, Phone, Mail, MapPin, Gauge, Trophy, Briefcase } from "lucide-react";

const Home = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const services = [
    {
      title: "Construction Works",
      desc: "Top-tier civil engineering and structural development for residential and commercial landmarks.",
      icon: <Hammer className="text-primary" size={32} />,
    },
    {
      title: "Real Estate Development",
      desc: "Strategic urban planning and high-yield property development from inception to completion.",
      icon: <Building className="text-primary" size={32} />,
    },
    {
      title: "Project Management",
      desc: "Ensuring timely delivery and precision in every project we undertake with expert supervision.",
      icon: <ShieldCheck className="text-primary" size={32} />,
    },
  ];

  const stats = [
    { label: "Completed Projects", value: "120+", icon: <Briefcase /> },
    { label: "Asset Value", value: "$12B+", icon: <Gauge /> },
    { label: "Years Excellence", value: "25+", icon: <Trophy /> },
    { label: "Happy Investors", value: "1k+", icon: <Users /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="home-page" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Scroll Progress Bar */}
      <motion.div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        height: '4px', 
        background: 'var(--primary)', 
        transformOrigin: '0%',
        scaleX,
        zIndex: 1000
      }} />

      {/* Dynamic Background Glows */}
      <div className="bg-glow" style={{ top: '5%', left: '-10%', background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 60%)' }} />
      <div className="bg-glow" style={{ top: '40%', right: '-15%', background: 'radial-gradient(circle, rgba(226, 168, 86, 0.15) 0%, transparent 70%)', width: '800px', height: '800px' }} />
      <div className="bg-glow" style={{ bottom: '10%', left: '10%', background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 60%)' }} />

      {/* Hero Section */}
      <section style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(10,11,16,1)), url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        paddingTop: '100px'
      }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h5 style={{ color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '8px', marginBottom: '16px', fontWeight: '600' }}>Mastering Foundations</h5>
              <h1 style={{ fontSize: 'clamp(44px, 8vw, 84px)', lineHeight: '1', maxWidth: '900px', marginBottom: '24px', fontWeight: '800' }}>
                Transforming <span className="gradient-text">Dreams</span> into Iconic Skylines
              </h1>
              <p style={{ fontSize: '20px', color: 'var(--text-dim)', maxWidth: '650px', marginBottom: '48px', lineHeight: '1.8' }}>
                We engineer the future of luxury living and urban development, connecting visionaries with world-class investment opportunities in high-growth real estate.
              </p>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <motion.button 
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary" 
                  style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '16px 32px', fontSize: '18px' }}
                >
                  Start Your Journey <ArrowRight size={22} />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-outline"
                  style={{ padding: '16px 32px', fontSize: '18px' }}
                >
                  View Our Portfolio
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ background: 'transparent' }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '80px' }}
          >
            <h2 style={{ fontSize: '48px', marginBottom: '16px', fontWeight: '800' }}>Excellence in Every Pillar</h2>
            <div style={{ width: '80px', height: '4px', background: 'var(--primary)', margin: '0 auto', borderRadius: '2px' }}></div>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}
          >
            {services.map((service, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ y: -15, borderColor: 'var(--primary)', boxShadow: '0 20px 40px -20px var(--primary-glow)' }}
                className="premium-card" 
                style={{ padding: '48px', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div style={{ marginBottom: '32px', background: 'linear-gradient(135deg, rgba(192, 161, 114, 0.2), transparent)', width: '80px', height: '80px', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {React.cloneElement(service.icon, { size: 40 })}
                </div>
                <h3 style={{ fontSize: '26px', marginBottom: '16px', fontWeight: '700' }}>{service.title}</h3>
                <p style={{ color: 'var(--text-dim)', lineHeight: '1.8', fontSize: '16px' }}>{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '0' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ 
            margin: '0 20px', 
            borderRadius: '40px', 
            background: 'rgba(255, 255, 255, 0.02)',
            backdropFilter: 'blur(10px)',
            border: '1px solid var(--glass-border)',
            padding: '80px 40px'
          }}
        >
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '60px', textAlign: 'center' }}>
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
              >
                <div style={{ color: 'var(--primary)', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
                  {React.cloneElement(stat.icon, { size: 32 })}
                </div>
                <h1 style={{ fontSize: '64px', fontWeight: '800', margin: '0', color: '#fff' }}>{stat.value}</h1>
                <p style={{ color: 'var(--text-dim)', fontWeight: '500', fontSize: '18px', marginTop: '8px' }}>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ paddingTop: '120px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '100px', alignItems: 'center' }}>
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 style={{ fontSize: '48px', marginBottom: '24px', fontWeight: '800', lineHeight: 1.1 }}>Let's Build Your <span className="gradient-text">Success</span></h2>
              <p style={{ color: 'var(--text-dim)', marginBottom: '48px', fontSize: '18px', lineHeight: 1.8 }}>
                Our visionary expertise meets your investment potential. Reach out to our global headquarters in Dubai to explore exclusive property developments.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {[
                  { icon: <Phone />, label: "Global Hotline", val: "+971 4 123 4567" },
                  { icon: <Mail />, label: "Official Inquiry", val: "partners@premiumconstruct.com" },
                  { icon: <MapPin />, label: "Headquarters", val: "Skyline Towers, Office 404, Dubai Financial District" }
                ].map((item, i) => (
                  <motion.div 
                    whileHover={{ x: 10 }}
                    key={i} 
                    style={{ display: 'flex', gap: '24px', alignItems: 'center' }}
                  >
                    <div style={{ 
                      padding: '16px', 
                      borderRadius: '20px', 
                      background: 'rgba(192, 161, 114, 0.1)', 
                      color: 'var(--primary)',
                      border: '1px solid rgba(192, 161, 114, 0.2)'
                    }}>{item.icon}</div>
                    <div>
                      <h5 style={{ margin: 0, fontSize: '14px', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.label}</h5>
                      <p style={{ color: '#fff', fontSize: '18px', fontWeight: '500', marginTop: '4px' }}>{item.val}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="premium-card" 
              style={{ padding: '60px', background: 'rgba(255,255,255,0.01)', boxShadow: '0 40px 100px -20px rgba(0,0,0,0.5)' }}
            >
              <form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <h3 style={{ marginBottom: '8px' }}>Send a Private Brief</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                  <input type="text" placeholder="First Name" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '18px', borderRadius: '14px', color: '#fff', fontSize: '16px' }} />
                  <input type="text" placeholder="Last Name" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '18px', borderRadius: '14px', color: '#fff', fontSize: '16px' }} />
                </div>
                <input type="email" placeholder="Professional Email" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '18px', borderRadius: '14px', color: '#fff', fontSize: '16px' }} />
                <textarea rows="4" placeholder="Your Project Vision" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '18px', borderRadius: '14px', color: '#fff', fontSize: '16px', resize: 'none' }}></textarea>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary" 
                  type="button" 
                  style={{ padding: '18px', fontSize: '18px' }}
                >
                  Initialize Consultation
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer Space */}
      <div style={{ height: '100px' }}></div>
    </div>
  );
};

export default Home;

