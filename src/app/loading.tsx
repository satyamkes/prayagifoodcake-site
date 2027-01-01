export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading PrayagiFood Cakes"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F2F4] dark:bg-[#070507]"
    >
      <div className="relative flex h-32 w-32 items-center justify-center rounded-full p-[3px] shadow-card sm:h-36 sm:w-36">
        <div className="loader-ring absolute inset-0 rounded-full" />
        <div className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-[#FCF9FA] p-2 dark:bg-[#120D10]">
          <img
            src="/images/brand/logo-seal.png"
            alt="PrayagiFood Cakes"
            className="h-full w-full rounded-full object-contain"
          />
        </div>
      </div>
      <div className="mt-5 h-[2.5px] w-32 overflow-hidden rounded-full bg-maroon/10 dark:bg-gold/15">
        <div className="loader-bar h-full rounded-full bg-gradient-to-r from-maroon via-gold to-terracotta dark:from-gold-dark dark:via-gold-light dark:to-gold" />
      </div>
    </div>
  );
}
