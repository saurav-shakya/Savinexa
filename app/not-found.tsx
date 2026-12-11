import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="text-4xl font-medium">Page not found</h1>
      <p className="mt-4 text-muted">The page you&rsquo;re looking for doesn&rsquo;t exist.</p>
      <LinkButton href="/" className="mt-8">
        Back to home
      </LinkButton>
    </div>
  );
}
