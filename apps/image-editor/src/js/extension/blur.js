/**
 * @author NHN. FE Development Team <dl_javascript@nhn.com>
 * @fileoverview Blur extending fabric.filters.Convolute
 */
import * as fabric from 'fabric';

/**
 * Blur object
 * @class Blur
 * @extends {fabric.filters.Convolute}
 * @ignore
 */
class Blur extends fabric.filters.Convolute {
  /**
   * constructor
   * @override
   */
  constructor() {
    super({ matrix: [1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9] });
  }
}

/**
 * Filter type
 * @param {String} type
 * @default
 */
Blur.type = 'Blur';

export default Blur;
