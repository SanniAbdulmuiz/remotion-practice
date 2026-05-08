import {
  useCurrentFrame,
  interpolate,
  Img,
  staticFile,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { Html5Audio } from "remotion";

const albums = [
  {
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    artist: "Luna Eclipse",
    title: "Midnight Dreams",
  },
  {
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    artist: "The Velvets",
    title: "Neon Nights",
  },
  {
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    artist: "Ocean Drive",
    title: "Wave Rider",
  },
  {
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    artist: "Forest Beats",
    title: "Green Light",
  },
  {
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    artist: "Solar Flare",
    title: "Golden Hour",
  },
  {
    gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    artist: "Pink Cloud",
    title: "Soft Landing",
  },
];

const music = staticFile("music.mp3");
const HOOK_LENGTH = 240;
const SECTION_LENGTH = 300;

export const MyComposition = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(music);

  const hookStart = 0;
  const logoStart = HOOK_LENGTH;
  const counterStart = HOOK_LENGTH + SECTION_LENGTH;
  const albumsStart = HOOK_LENGTH + SECTION_LENGTH * 2;
  const ctaStart = HOOK_LENGTH + SECTION_LENGTH * 3;

  const visualization = audioData
    ? visualizeAudio({
        fps,
        frame,
        audioData,
        numberOfSamples: 8,
      })
    : Array(8).fill(0);

  const hookOpacity = interpolate(
    frame,
    [hookStart, hookStart + 30, hookStart + 180, hookStart + 210],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" },
  );

  const blackBgOpacity = interpolate(
    frame,
    [hookStart, hookStart + 30, hookStart + 210, hookStart + 240],
    [1, 1, 1, 0],
    { extrapolateRight: "clamp" },
  );

  const logoOpacity = interpolate(
    frame,
    [logoStart, logoStart + 30, logoStart + 240, logoStart + 270],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" },
  );

  const logoScale = 1 + (visualization[0] || 0) * 0.3;

  const counterOpacity = interpolate(
    frame,
    [counterStart, counterStart + 30, counterStart + 240, counterStart + 270],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" },
  );

  const counterScale = 1 + (visualization[0] || 0) * 0.2;

  const albumsOpacity = interpolate(
    frame,
    [albumsStart, albumsStart + 30, albumsStart + 240, albumsStart + 270],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" },
  );

  const ctaOpacity = interpolate(
    frame,
    [ctaStart, ctaStart + 30, ctaStart + 240, ctaStart + 270],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" },
  );

  const ctaBgOpacity = interpolate(
    frame,
    [ctaStart, ctaStart + 30, ctaStart + 270, ctaStart + 300],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" },
  );

  const count = Math.floor(
    interpolate(frame, [counterStart, counterStart + 270], [0, 12000], {
      extrapolateRight: "clamp",
    }),
  );

  return (
    <>
      <Html5Audio src={music} />
      <div
        style={{
          backgroundColor: "black",
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          opacity: blackBgOpacity,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <h1
            style={{
              color: "white",
              fontSize: 64,
              fontFamily: "system-ui, sans-serif",
              textAlign: "center",
              opacity: hookOpacity,
              transform: `scale(${logoScale})`,
            }}
          >
            Where do you even buy music anymore?
          </h1>
        </div>
      </div>

      <div
        style={{
          background:
            "linear-gradient(135deg, #FF6B35 0%, #F7931E 50%, #FFB347 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          top: 0,
          left: 0,
          opacity: logoOpacity,
        }}
      >
        <Img
          src={staticFile("cow-logo-png.webp")}
          style={{
            width: 400,
            height: "auto",
            transform: `scale(${logoScale})`,
          }}
        />
        <p
          style={{
            color: "white",
            fontSize: 32,
            fontFamily: "system-ui, sans-serif",
            marginTop: 24,
          }}
        >
          Music, delivered.
        </p>
        <div
          style={{
            display: "flex",
            gap: 8,
            marginTop: 20,
            alignItems: "flex-end",
            height: 60,
          }}
        >
          {visualization.map((v, i) => (
            <div
              key={i}
              style={{
                width: 12,
                height: 20 + v * 80,
                backgroundColor: "white",
                borderRadius: 4,
                opacity: 0.8,
              }}
            />
          ))}
        </div>
      </div>

      <div
        style={{
          background:
            "linear-gradient(135deg, #FF6B35 0%, #F7931E 50%, #FFB347 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          top: 0,
          left: 0,
          opacity: counterOpacity,
        }}
      >
        <h1
          style={{
            color: "white",
            fontSize: 96,
            fontFamily: "system-ui, sans-serif",
            fontWeight: "bold",
            transform: `scale(${counterScale})`,
          }}
        >
          {count.toLocaleString()}+
        </h1>
        <p
          style={{
            color: "white",
            fontSize: 32,
            fontFamily: "system-ui, sans-serif",
            marginTop: 16,
          }}
        >
          happy customers
        </p>
      </div>

      <div
        style={{
          backgroundColor: "#1a1a2e",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          top: 0,
          left: 0,
          opacity: albumsOpacity,
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 16,
          }}
        >
          {albums.map((album, i) => {
            const slideIn = interpolate(
              frame,
              [albumsStart + i * 20, albumsStart + 60 + i * 20],
              [150, 0],
              { extrapolateRight: "clamp" },
            );
            const barHeight = visualization[i % visualization.length] || 0;
            return (
              <div
                key={i}
                style={{
                  width: 140,
                  height: 180 + barHeight * 60,
                  borderRadius: 12,
                  background: album.gradient,
                  transform: `translateX(${slideIn}px)`,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: 12,
                }}
              >
                <p
                  style={{
                    color: "white",
                    fontSize: 14,
                    fontFamily: "system-ui, sans-serif",
                    fontWeight: "bold",
                    margin: 0,
                    textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                  }}
                >
                  {album.title}
                </p>
                <p
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: 11,
                    fontFamily: "system-ui, sans-serif",
                    margin: 0,
                    textShadow: "0 1px 2px rgba(0,0,0,0.5)",
                  }}
                >
                  {album.artist}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          backgroundColor: "black",
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          opacity: ctaBgOpacity,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <h1
            style={{
              color: "white",
              fontSize: 72,
              fontFamily: "system-ui, sans-serif",
              fontWeight: "bold",
              margin: 0,
              opacity: ctaOpacity,
            }}
          >
            Find your sound
          </h1>
          <p
            style={{
              color: "#FF6B35",
              fontSize: 36,
              fontFamily: "system-ui, sans-serif",
              marginTop: 24,
              opacity: ctaOpacity,
            }}
          >
            discdepot.com
          </p>
        </div>
      </div>
    </>
  );
};
