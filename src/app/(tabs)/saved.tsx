// Route file for the Saved screen. The screen itself lives in src/screens (decision D13).
import { router } from "expo-router";
import { useFinishRemovalOnLeave } from "../../hooks/useFinishRemovalOnLeave";
import SavedScreen from "../../screens/SavedScreen";

export default function SavedRoute() {
  useFinishRemovalOnLeave();
  return (
    <SavedScreen
      onOpenArtwork={(artwork) => router.push({ pathname: "/artwork/[id]", params: { id: String(artwork.id) } })}
    />
  );
}
