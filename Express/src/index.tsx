
      import { registerRoot } from "remotion";
      import { Composition } from "remotion";
      import { DynamicVideo } from "./DynamicVideo";

      registerRoot(() => (
        <Composition
          id="MyVideo"
          component={DynamicVideo}
          durationInFrames={150}
          fps={30}
          width={1280}
          height={720}
        />
      ));
    