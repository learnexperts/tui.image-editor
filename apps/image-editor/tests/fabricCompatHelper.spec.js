import { fabric } from 'fabric';
import {
  cloneObject,
  getImageFilterClass,
  getScenePointer,
  loadImageFromURL,
  registerImageFilterClass,
  rotatePointAround,
  setCanvasBackgroundImage,
  setGlFilteringEnabled,
  setObjectCachingDefault,
} from '@/helper/fabricCompatHelper';

describe('fabricCompatHelper', () => {
  it('loadImageFromURL should resolve with the loaded image and pass the options through', async () => {
    const image = {};
    jest.spyOn(fabric.Image, 'fromURL').mockImplementation((url, callback) => callback(image));

    await expect(loadImageFromURL('foo.png', { crossOrigin: 'Anonymous' })).resolves.toBe(image);
    expect(fabric.Image.fromURL).toHaveBeenCalledWith('foo.png', expect.any(Function), {
      crossOrigin: 'Anonymous',
    });
  });

  it('setCanvasBackgroundImage should resolve with the background image the canvas ended up with', async () => {
    const backgroundImage = {};
    const canvas = {
      backgroundImage: null,
      setBackgroundImage: jest.fn((img, callback) => {
        canvas.backgroundImage = backgroundImage;
        callback();
      }),
    };

    await expect(setCanvasBackgroundImage(canvas, 'foo.png', { padding: 0 })).resolves.toBe(
      backgroundImage
    );
    expect(canvas.setBackgroundImage).toHaveBeenCalledWith('foo.png', expect.any(Function), {
      padding: 0,
    });
  });

  it('cloneObject should turn the callback-style clone into a promise', async () => {
    const clone = {};
    const object = { clone: jest.fn((callback) => callback(clone)) };

    await expect(cloneObject(object)).resolves.toBe(clone);
  });

  it('getScenePointer should return the pointer in canvas coordinates', () => {
    const pointer = { x: 1, y: 2 };
    const canvas = { getPointer: jest.fn().mockReturnValue(pointer) };
    const event = {};

    expect(getScenePointer(canvas, event)).toBe(pointer);
    expect(canvas.getPointer).toHaveBeenCalledWith(event);
  });

  it('rotatePointAround should rotate a point about an origin', () => {
    const rotated = rotatePointAround(
      new fabric.Point(1, 0),
      new fabric.Point(0, 0),
      fabric.util.degreesToRadians(90)
    );

    expect(rotated.x).toBeCloseTo(0);
    expect(rotated.y).toBeCloseTo(1);
  });

  it('registerImageFilterClass and getImageFilterClass should round-trip a custom filter', () => {
    class Dummy {}

    registerImageFilterClass('LexBotDummyFilter', Dummy);

    expect(getImageFilterClass('LexBotDummyFilter')).toBe(Dummy);
    expect(getImageFilterClass('NoSuchFilter')).toBeUndefined();

    delete fabric.Image.filters.LexBotDummyFilter;
  });

  it('setGlFilteringEnabled and setObjectCachingDefault should reach fabric', () => {
    setGlFilteringEnabled(false);
    setObjectCachingDefault(false);

    expect(fabric.enableGLFiltering).toBe(false);
    expect(fabric.Object.prototype.objectCaching).toBe(false);
  });
});
