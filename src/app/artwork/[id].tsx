// Route file for /artwork/<id>. The screen itself lives in src/screens (decision D13).
import { router, useLocalSearchParams } from "expo-router";
import ArtworkDetailScreen from "../../screens/ArtworkDetailScreen";

export default function ArtworkRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ArtworkDetailScreen
      id={Number(id)}
      onBack={() => (router.canGoBack() ? router.back() : router.replace("/"))}
      onViewFullScreen={(artwork) =>
        router.push({
          pathname: "/comfort-view",
          params: {
            imageUrl: artwork.imageUrl ?? "",
            title: artwork.title,
            creator: artwork.creator ?? "",
          },
        })
      }
    />
  );
}
