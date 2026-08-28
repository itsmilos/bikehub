import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-black tracking-tight">
              BIKEHUB.
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-black/50">
              Premium bikes, components and accessories for riders who expect
              more from every ride.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold">Shop</h3>

            <ul className="mt-5 space-y-3 text-sm text-black/60">
              <li>
                <Link
                  href="/shop"
                  className="transition-colors hover:text-black"
                >
                  All Products
                </Link>
              </li>

              <li>
                <Link
                  href="/shop/bikes"
                  className="transition-colors hover:text-black"
                >
                  Bikes
                </Link>
              </li>

              <li>
                <Link
                  href="/shop/components"
                  className="transition-colors hover:text-black"
                >
                  Components
                </Link>
              </li>

              <li>
                <Link
                  href="/shop/accessories"
                  className="transition-colors hover:text-black"
                >
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold">Help</h3>

            <ul className="mt-5 space-y-3 text-sm text-black/60">
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-black"
                >
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  href="/shipping"
                  className="transition-colors hover:text-black"
                >
                  Shipping
                </Link>
              </li>

              <li>
                <Link
                  href="/returns"
                  className="transition-colors hover:text-black"
                >
                  Returns
                </Link>
              </li>

              <li>
                <Link
                  href="/faq"
                  className="transition-colors hover:text-black"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-black/5 pt-6 text-xs text-black/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 BIKEHUB. All rights reserved.</p>

          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-black"
            >
              Privacy
            </Link>

            <Link href="/terms" className="transition-colors hover:text-black">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
