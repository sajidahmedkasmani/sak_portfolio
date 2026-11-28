export default function Footer({ profile }: { profile: any }) {
  return (
    <footer className="py-8 border-t border-white/10 text-center text-gray-500 text-sm">
      <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  );
}