/**
 * @author NHN. FE Development Team <dl_javascript@nhn.com>
 * @fileoverview Sharpen extending fabric.Image.filters.Convolute
 */
import { fabric } from 'fabric';

/**
 * Sharpen object
 * @class Sharpen
 * @extends {fabric.Image.filters.Convolute}
 * @ignore
 */
class Sharpen extends fabric.Image.filters.Convolute {
  /**
   * constructor
   * @override
   */
  constructor() {
    super();

    this.matrix = [0, -1, 0, -1, 5, -1, 0, -1, 0];
  }
}

/**
 * Filter type
 * @param {String} type
 * @default
 */
Sharpen.prototype.type = 'Sharpen';

export default Sharpen;
