import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal, fadeUp, staggerContainer } from '../hooks/useScrollReveal';
import { PERSONAL_DETAILS } from '../constants';

type GifFrame = {
  bitmap: ImageBitmap;
  durationMs: number;
};

export const About: React.FC = () => {
  const heading = useScrollReveal();
  const content = useScrollReveal();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gifFramesRef = useRef<GifFrame[]>([]);
  const gifFramesPromiseRef = useRef<Promise<GifFrame[]> | null>(null);
  const gifBufferPromiseRef = useRef<Promise<ArrayBuffer> | null>(null);
  const firstFrameBitmapRef = useRef<ImageBitmap | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  const wasVisibleRef = useRef(false);

  const drawFrame = (bitmap: ImageBitmap) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (canvas.width !== bitmap.width || canvas.height !== bitmap.height) {
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  };

  const stopPlayback = () => {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    isPlayingRef.current = false;
  };

  const playFromStart = async () => {
    const frames = await loadGifFrames();
    if (frames.length === 0) return;

    stopPlayback();
    isPlayingRef.current = true;

    let frameIndex = 0;
    let elapsedForFrame = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      if (!isPlayingRef.current) return;

      const delta = now - lastTime;
      lastTime = now;
      elapsedForFrame += delta;

      while (
        frameIndex < frames.length - 1 &&
        elapsedForFrame >= frames[frameIndex].durationMs
      ) {
        elapsedForFrame -= frames[frameIndex].durationMs;
        frameIndex += 1;
      }

      drawFrame(frames[frameIndex].bitmap);

      if (frameIndex >= frames.length - 1) {
        stopPlayback();
        return;
      }

      animationFrameRef.current = requestAnimationFrame(step);
    };

    drawFrame(frames[0].bitmap);
    animationFrameRef.current = requestAnimationFrame(step);
  };

  const loadGifFrames = async (): Promise<GifFrame[]> => {
    if (gifFramesRef.current.length > 0) {
      return gifFramesRef.current;
    }

    if (gifFramesPromiseRef.current) {
      return gifFramesPromiseRef.current;
    }

    gifFramesPromiseRef.current = (async () => {
      if (!('ImageDecoder' in window)) {
        throw new Error('ImageDecoder is not supported in this browser.');
      }

      const supportsGif = await ImageDecoder.isTypeSupported('image/gif');
      if (!supportsGif) {
        throw new Error('Animated GIF decoding is not supported in this browser.');
      }

      if (!gifBufferPromiseRef.current) {
        gifBufferPromiseRef.current = fetch('/myanimation.gif', { cache: 'no-cache' }).then(async (response) => {
          if (!response.ok) {
            throw new Error('Failed to fetch About GIF.');
          }

          return response.arrayBuffer();
        });
      }

      const gifBuffer = await gifBufferPromiseRef.current;
      const decoder = new ImageDecoder({
        data: gifBuffer,
        type: 'image/gif',
        preferAnimation: true,
      });

      try {
        await decoder.tracks.ready;
        const frameCount = decoder.tracks.selectedTrack?.frameCount ?? 1;
        const decodedFrames: GifFrame[] = [];

        for (let frameIndex = 0; frameIndex < frameCount; frameIndex += 1) {
          const { image } = await decoder.decode({ frameIndex });
          const bitmap = await createImageBitmap(image);
          const durationMs = Math.max(16, Math.round((image.duration ?? 100_000) / 1000));

          image.close();
          decodedFrames.push({ bitmap, durationMs });
        }

        gifFramesRef.current = decodedFrames;
        return decodedFrames;
      } finally {
        decoder.close();
      }
    })();

    try {
      return await gifFramesPromiseRef.current;
    } catch (error) {
      gifFramesPromiseRef.current = null;
      throw error;
    }
  };

  const loadFirstFrame = async (): Promise<ImageBitmap | null> => {
    if (firstFrameBitmapRef.current) {
      return firstFrameBitmapRef.current;
    }

    if (!('ImageDecoder' in window)) {
      throw new Error('ImageDecoder is not supported in this browser.');
    }

    const supportsGif = await ImageDecoder.isTypeSupported('image/gif');
    if (!supportsGif) {
      throw new Error('Animated GIF decoding is not supported in this browser.');
    }

    if (!gifBufferPromiseRef.current) {
      gifBufferPromiseRef.current = fetch('/myanimation.gif', { cache: 'no-cache' }).then(async (response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch About GIF.');
        }

        return response.arrayBuffer();
      });
    }

    const gifBuffer = await gifBufferPromiseRef.current;
    const decoder = new ImageDecoder({
      data: gifBuffer,
      type: 'image/gif',
      preferAnimation: true,
    });

    try {
      const { image } = await decoder.decode({ frameIndex: 0 });
      const bitmap = await createImageBitmap(image);
      image.close();
      firstFrameBitmapRef.current = bitmap;
      return bitmap;
    } finally {
      decoder.close();
    }
  };

  useEffect(() => {
    let isMounted = true;

    const renderFirstFrame = async () => {
      try {
        const firstFrame = await loadFirstFrame();
        if (isMounted && firstFrame) {
          drawFrame(firstFrame);
        }
      } catch (error) {
        console.error('Failed to load About GIF frames.', error);
      }
    };

    void renderFirstFrame();
    void loadGifFrames()
      .catch((error) => {
        console.error('Failed to preload About GIF frames.', error);
      });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            wasVisibleRef.current = false;
            return;
          }

          if (!wasVisibleRef.current) {
            wasVisibleRef.current = true;
            void playFromStart().catch((error) => {
              console.error('Failed to play About GIF on view.', error);
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    const section = sectionRef.current;
    if (section) {
      observer.observe(section);
    }

    return () => {
      isMounted = false;
      observer.disconnect();
      stopPlayback();
      firstFrameBitmapRef.current?.close();
      firstFrameBitmapRef.current = null;
      gifFramesRef.current.forEach((frame) => frame.bitmap.close());
      gifFramesRef.current = [];
      gifFramesPromiseRef.current = null;
      gifBufferPromiseRef.current = null;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-20 py-20 bg-gray-50 dark:bg-transparent relative overflow-hidden"
    >
      <div className="ambient-orb ambient-orb-teal orb-top-right" />

      <div ref={containerRef} className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <motion.div
          ref={heading.ref}
          animate={heading.controls}
          initial="hidden"
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">About Me</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            ref={content.ref}
            animate={content.controls}
            initial="hidden"
            variants={staggerContainer(0.15)}
            className="space-y-6"
          >
            <motion.p variants={fadeUp} className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {PERSONAL_DETAILS.summary}
            </motion.p>
            <motion.p variants={fadeUp} className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              My journey involves a balanced mix of academic learning and practical application. I am passionate
              about creating clean, efficient code and intuitive user interfaces.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
              {['Full Stack Dev', 'CS Undergraduate', 'Industry Placement Seeker'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary dark:bg-primary/20 dark:text-indigo-300 border border-primary/20"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            animate={content.controls}
            initial="hidden"
            variants={fadeUp}
            className="flex justify-center md:justify-end items-start mt-12 md:-mt-28"
          >
            <div className="relative w-full max-w-[28rem] h-[32rem] md:h-[38rem]">
              <motion.div
                className="absolute inset-0 overflow-hidden"
                transition={{ duration: 0.5 }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Replay the About animation"
                  onClick={() => void playFromStart()}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      void playFromStart();
                    }
                  }}
                  className="w-full h-full cursor-pointer"
                >
                  <canvas
                    ref={canvasRef}
                    role="img"
                    aria-label="Matheesha getting suited up"
                    className="w-full h-full object-contain object-center"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
