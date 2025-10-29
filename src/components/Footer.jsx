export default function Footer() {
  return (
    <footer className="w-full bg-indigo-50 text-center py-4 mt-auto shadow-inner">
      <div className="max-w-[1440px] mx-auto text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} TicketApp. All rights reserved.
      </div>
    </footer>
  );
}
