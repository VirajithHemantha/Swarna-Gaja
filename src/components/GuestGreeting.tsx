import React from 'react';
import { motion } from 'motion/react';
import { useGuest } from '../useGuest';
import { GuestInviteCard } from './GuestInviteCard';

export const GuestGreeting: React.FC = () => {
  const { guest } = useGuest();
  if (!guest) return null;

  return (
    <div className="w-full bg-[#FCF8F1] flex justify-center items-center py-14 sm:py-20 px-5 z-20 relative">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="w-full"
      >
        <GuestInviteCard prefix={guest.prefix} guest={guest.name} />
      </motion.div>
    </div>
  );
};
