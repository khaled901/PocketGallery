// Route file for the Search screen. The screen itself lives in src/screens (decision D13).
import { router } from "expo-router";
import SearchScreen from "../../screens/SearchScreen";

export default function SearchRoute() {
  return (
    <SearchScreen
      onOpenArtwork={(artwork) => router.push({ pathname: "/artwork/[id]", params: { id: String(artwork.id) } })}
    />
  );
}
