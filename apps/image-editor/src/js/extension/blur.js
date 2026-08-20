/**
 * @author NHN. FE Development Team <dl_javascript@nhn.com>
 * @fileoverview Blur extending fabric.Image.filters.Convolute
 */
import { fabric } from 'fabric';

/**
 * Blur object
 * @class Blur
 * @extends {fabric.Image.filters.Convolute}
 * @ignore
 */
class Blur extends fabric.Image.filters.Convolute {
  /**
   * constructor
   * @override
   */
  constructor() {
    super();

    this.matrix = [1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9];
  }
}

/**
 * Filter type
 * @param {String} type
 * @default
 */
Blur.prototype.type = 'Blur';

export default Blur;
