import { Button, Input } from "@heroui/react";
import { Ticket, Sparkles, Bell, Music, PartyPopper, Calendar, MapPin, Star } from "lucide-react";
import Head from "next/head";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  const features = [
    { icon: <Ticket size={24} />, title: "Easy Booking", desc: "Book tickets in seconds" },
    { icon: <Calendar size={24} />, title: "Live Events", desc: "Concerts, shows & more" },
    { icon: <MapPin size={24} />, title: "Nearby Events", desc: "Discover what's around you" },
    { icon: <Star size={24} />, title: "Best Prices", desc: "Exclusive deals & offers" },
  ];

  return (
    <>
      <Head>
        <title>ANZ Tickets - Coming Soon</title>
        <meta name="description" content="ANZ Tickets - Your gateway to unforgettable experiences. Coming soon!" />
      </Head>

      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="container px-3 sm:px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <img src="/images/Logo.png" height={50} width={93} alt="ANZ Tickets" className="w-fit max-w-20 sm:max-w-24 object-contain" />
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-medium text-primary-grey">Follow us</span>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center cursor-pointer hover:bg-secondary/20 transition-colors">
                  <Music size={14} className="text-secondary" />
                </div>
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center cursor-pointer hover:bg-secondary/20 transition-colors">
                  <PartyPopper size={14} className="text-secondary" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 container px-3 sm:px-4 flex flex-col items-center justify-center py-8 sm:py-12">
          {/* Floating Icons */}
          <div className="relative w-full max-w-4xl">
            <motion.div
              className="absolute -top-4 left-4 sm:left-12 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl dark-gradient flex items-center justify-center animate-float"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Ticket size={24} className="text-white sm:w-8 sm:h-8" />
            </motion.div>
            <motion.div
              className="absolute -top-8 right-8 sm:right-20 w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-faded flex items-center justify-center animate-float"
              style={{ animationDelay: "1s" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Sparkles size={20} className="text-primary-purple-start sm:w-6 sm:h-6" />
            </motion.div>
            <motion.div
              className="absolute top-20 -left-2 sm:left-0 w-8 h-8 sm:w-12 sm:h-12 rounded-lg bg-secondary flex items-center justify-center animate-float"
              style={{ animationDelay: "2s" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Music size={16} className="text-white sm:w-5 sm:h-5" />
            </motion.div>
            <motion.div
              className="absolute top-32 -right-2 sm:right-4 w-10 h-10 sm:w-14 sm:h-14 rounded-2xl bg-faded flex items-center justify-center animate-float"
              style={{ animationDelay: "1.5s" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <PartyPopper size={20} className="text-primary-purple-end sm:w-6 sm:h-6" />
            </motion.div>
          </div>

          {/* Hero Section */}
          <motion.div
            className="text-center max-w-3xl mx-auto relative z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-faded mb-6">
              <Sparkles size={16} className="text-primary-purple-start" />
              <span className="text-sm font-semibold text-secondary">Something Amazing is Brewing</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-secondary mb-4 sm:mb-6 leading-tight">
              Get Ready for{" "}
              <span className="text-gradient">Unforgettable</span>{" "}
              Experiences
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-primary-grey max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
              We're crafting the ultimate ticket booking platform. From electrifying concerts to 
              magical theatre nights — your next adventure is just a click away.
            </p>

            {/* Email Subscription */}
            <motion.div
              className="max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {!isSubscribed ? (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    classNames={{
                      input: "text-secondary",
                      inputWrapper: "bg-white border-2 border-faded hover:border-primary-purple-start focus-within:border-primary-purple-start shadow-sm",
                    }}
                    startContent={<Bell size={18} className="text-primary-grey" />}
                    required
                  />
                  <Button
                    type="submit"
                    color="primary"
                    className="font-semibold text-white px-6 shrink-0 animate-pulse-glow"
                  >
                    Notify Me
                  </Button>
                </form>
              ) : (
                <motion.div
                  className="bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center justify-center gap-2"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                >
                  <Sparkles size={20} className="text-green-600" />
                  <p className="text-green-700 font-semibold">You're on the list! We'll notify you when we launch.</p>
                </motion.div>
              )}
              <p className="text-xs sm:text-sm text-primary-grey mt-3">
                Be the first to know when we go live. No spam, we promise!
              </p>
            </motion.div>
          </motion.div>

          {/* Features Preview */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-16 sm:mt-20 w-full max-w-4xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-faded hover:border-primary-purple-start transition-all hover:shadow-lg group cursor-pointer"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl dark-gradient flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-white">{feature.icon}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-secondary mb-1">{feature.title}</h3>
                <p className="text-xs sm:text-sm text-primary-grey">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Countdown hint */}
          <motion.div
            className="mt-12 sm:mt-16 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-sm sm:text-base text-primary-grey mb-2">Launching in</p>
            <div className="flex items-center justify-center gap-2 sm:gap-4">
              {[
                { value: "14", label: "Days" },
                { value: "08", label: "Hours" },
                { value: "32", label: "Mins" },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-xl bg-secondary flex items-center justify-center">
                    <span className="text-2xl sm:text-3xl font-bold text-white">{item.value}</span>
                  </div>
                  <span className="text-xs sm:text-sm text-primary-grey mt-1 sm:mt-2">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="w-full bg-secondary p-4 sm:p-5 md:p-6">
          <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
            <img src="/images/Logo.png" height={40} width={75} alt="ANZ Tickets" className="w-fit max-w-20 object-contain" />
            <p className="text-xs sm:text-sm text-primary-light text-center sm:text-right">
              © 2026 ANZ Tickets. All rights reserved. Something epic is on the way!
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
