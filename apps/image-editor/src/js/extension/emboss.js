/**
 * @author NHN. FE Development Team <dl_javascript@nhn.com>
 * @fileoverview Emboss extending fabric.filters.Convolute
 */
import * as fabric from 'fabric';

/**
 * Emboss object
 * @class Emboss
 * @extends {fabric.filters.Convolute}
 * @ignore
 */
class Emboss extends fabric.filters.Convolute {
  /**
   * constructor
   * @override
   */
  constructor() {
    super({ matrix: [1, 1, 1, 1, 0.7, -1, -1, -1, -1] });
  }
}

/**
 * Filter type
 * @param {String} type
 * @default
 */
Emboss.type = 'Emboss';

export default Emboss;
