import { fabric } from 'fabric';
import Blur from '@/extension/blur';
import Sharpen from '@/extension/sharpen';
import Emboss from '@/extension/emboss';
import Mask from '@/extension/mask';
import ColorFilter from '@/extension/colorFilter';
import ArrowLine from '@/extension/arrowLine';
import Cropzone from '@/extension/cropzone';

describe('extension classes', () => {
  describe('convolute filters', () => {
    const cases = [
      [Blur, 'Blur', [1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9]],
      [Sharpen, 'Sharpen', [0, -1, 0, -1, 5, -1, 0, -1, 0]],
      [Emboss, 'Emboss', [1, 1, 1, 1, 0.7, -1, -1, -1, -1]],
    ];

    it.each(cases)(
      '%p should extend Convolute and expose its own matrix',
      (Filter, type, matrix) => {
        const instance = new Filter();

        expect(instance).toBeInstanceOf(fabric.Image.filters.Convolute);
        expect(instance.type).toBe(type);
        expect(instance.matrix).toEqual(matrix);
      }
    );

    it.each(cases)('%p should keep "type" on the prototype, as fabric expects', (Filter, type) => {
      expect(Object.prototype.hasOwnProperty.call(Filter.prototype, 'type')).toBe(true);
      expect(Filter.prototype.type).toBe(type);
    });

    it('should inherit applyTo2d from Convolute rather than redefining it', () => {
      expect(new Blur().applyTo2d).toBe(fabric.Image.filters.Convolute.prototype.applyTo2d);
    });
  });

  describe('Mask', () => {
    it('should extend BlendImage', () => {
      expect(new Mask()).toBeInstanceOf(fabric.Image.filters.BlendImage);
    });

    it('should be a no-op when no mask image is set', () => {
      const pipelineState = { canvasEl: document.createElement('canvas') };

      new Mask().applyTo(pipelineState);

      expect(pipelineState.imageData).toBeUndefined();
    });
  });

  describe('ColorFilter', () => {
    it('should extend BaseFilter and default color/threshold', () => {
      const colorFilter = new ColorFilter();

      expect(colorFilter).toBeInstanceOf(fabric.Image.filters.BaseFilter);
      expect(colorFilter.type).toBe('ColorFilter');
      expect(colorFilter.color).toBe('#FFFFFF');
      expect(colorFilter.threshold).toBe(45);
      expect(colorFilter.x).toBeNull();
      expect(colorFilter.y).toBeNull();
    });

    it('should take color, threshold and position from options', () => {
      const colorFilter = new ColorFilter({ color: '#FF0000', threshold: 10, x: 1, y: 2 });

      expect(colorFilter.color).toBe('#FF0000');
      expect(colorFilter.threshold).toBe(10);
      expect(colorFilter.x).toBe(1);
      expect(colorFilter.y).toBe(2);
    });
  });

  describe('ArrowLine', () => {
    it('should extend fabric.Line, report itself as a line and keep the arrow type', () => {
      const arrowLine = new ArrowLine([1, 2, 3, 4], { arrowType: { head: 'chevron' } });

      expect(arrowLine).toBeInstanceOf(fabric.Line);
      expect(arrowLine.type).toBe('line');
      expect(arrowLine.arrowType).toEqual({ head: 'chevron' });
      expect([arrowLine.x1, arrowLine.y1, arrowLine.x2, arrowLine.y2]).toEqual([1, 2, 3, 4]);
    });
  });

  describe('Cropzone', () => {
    it('should extend fabric.Rect and merge the extended options', () => {
      const canvas = {};
      const cropzone = new Cropzone(canvas, { left: 10, top: 20 }, { width: 30, height: 40 });

      expect(cropzone).toBeInstanceOf(fabric.Rect);
      expect(cropzone.type).toBe('cropzone');
      expect(cropzone.canvas).toBe(canvas);
      expect([cropzone.left, cropzone.top, cropzone.width, cropzone.height]).toEqual([
        10,
        20,
        30,
        40,
      ]);
    });

    it('should register the canvas event delegation triggers on construction', () => {
      const cropzone = new Cropzone({}, {}, {});

      expect(cropzone.canvasEventDelegation('objectMoved')).toBe('unregistered');
      expect(cropzone.canvasEventDelegation('objectScaled')).toBe('unregistered');

      cropzone.canvasEventRegister('objectMoved', () => {});

      expect(cropzone.canvasEventDelegation('objectMoved')).toBe('registered');
    });
  });
});
