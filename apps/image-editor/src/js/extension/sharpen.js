/**
 * @author NHN. FE Development Team <dl_javascript@nhn.com>
 * @fileoverview Sharpen extending fabric.filters.Convolute
 */
import * as fabric from 'fabric';

/**
 * Sharpen object
 * @class Sharpen
 * @extends {fabric.filters.Convolute}
 * @ignore
 */
class Sharpen extends fabric.filters.Convolute {
  /**
   * constructor
   * @override
   */
  constructor() {
    super({ matrix: [0, -1, 0, -1, 5, -1, 0, -1, 0] });
  }
}

/**
 * Filter type
 * @param {String} type
 * @default
 */
Sharpen.type = 'Sharpen';

export default Sharpen;
