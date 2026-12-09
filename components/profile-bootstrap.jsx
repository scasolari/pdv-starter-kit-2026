import { getSession } from "../auth.js";
import { StoreProvider } from "./store-provider.jsx";

export async function ProfileBootstrap({ children }) {
  const session = await getSession();
  const user = session?.user;
  const profile = user
    ? {
        name: user.name ?? null,
        email: user.email ?? null,
        image: user.image ?? null,
      }
    : null;

  return <StoreProvider profile={profile}>{children}</StoreProvider>;
}
