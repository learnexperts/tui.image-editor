import * as fabric from 'fabric';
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
  it('loadImageFromURL should resolve with the loaded image and split the load options from the image options', async () => {
    const image = {};
    jest.spyOn(fabric.FabricImage, 'fromURL').mockResolvedValue(image);

    await expect(
      loadImageFromURL('foo.png', { crossOrigin: 'Anonymous', padding: 0 })
    ).resolves.toBe(image);
    expect(fabric.FabricImage.fromURL).toHaveBeenCalledWith(
      'foo.png',
      { crossOrigin: 'Anonymous', signal: undefined },
      { padding: 0 }
    );
  });

  it('setCanvasBackgroundImage should assign an already-loaded image and render', async () => {
    const backgroundImage = { set: jest.fn() };
    const canvas = { backgroundImage: null, renderAll: jest.fn() };

    await expect(setCanvasBackgroundImage(canvas, backgroundImage, { padding: 0 })).resolves.toBe(
      backgroundImage
    );
    expect(backgroundImage.set).toHaveBeenCalledWith({ padding: 0 });
    expect(canvas.renderAll).toHaveBeenCalled();
  });

  it('setCanvasBackgroundImage should load a url before assigning it', async () => {
    const backgroundImage = {};
    const canvas = { backgroundImage: null, renderAll: jest.fn() };
    jest.spyOn(fabric.FabricImage, 'fromURL').mockResolvedValue(backgroundImage);

    await expect(setCanvasBackgroundImage(canvas, 'foo.png', { padding: 0 })).resolves.toBe(
      backgroundImage
    );
    expect(canvas.backgroundImage).toBe(backgroundImage);
  });

  it('cloneObject should return the promise fabric hands back', async () => {
    const clone = {};
    const object = { clone: jest.fn().mockResolvedValue(clone) };

    await expect(cloneObject(object)).resolves.toBe(clone);
  });

  it('getScenePointer should return the pointer in canvas coordinates', () => {
    const pointer = { x: 1, y: 2 };
    const canvas = { getScenePoint: jest.fn().mockReturnValue(pointer) };
    const event = {};

    expect(getScenePointer(canvas, event)).toBe(pointer);
    expect(canvas.getScenePoint).toHaveBeenCalledWith(event);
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
    expect(getImageFilterClass('Convolute')).toBe(fabric.filters.Convolute);
    expect(getImageFilterClass('NoSuchFilter')).toBeUndefined();
  });

  it('setGlFilteringEnabled and setObjectCachingDefault should reach fabric', () => {
    setGlFilteringEnabled(false);
    setObjectCachingDefault(false);

    expect(fabric.config.enableGLFiltering).toBe(false);
    expect(new fabric.Rect({}).objectCaching).toBe(false);
  });
});
