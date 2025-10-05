import useWindowSize from "../hooks/useWindowSize";

export default function ScreenSizeComponent() {
  const { width, height } = useWindowSize();

  return (
    <div>
      <h2>Current Screen Size</h2>
      <p>Width: {width}px</p>
      <p>Height: {height}px</p>
    </div>
  );
}
