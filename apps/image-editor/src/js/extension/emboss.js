/**
 * @author NHN. FE Development Team <dl_javascript@nhn.com>
 * @fileoverview Emboss extending fabric.Image.filters.Convolute
 */
import { fabric } from 'fabric';

/**
 * Emboss object
 * @class Emboss
 * @extends {fabric.Image.filters.Convolute}
 * @ignore
 */
class Emboss extends fabric.Image.filters.Convolute {
  /**
   * constructor
   * @override
   */
  constructor() {
    super();

    this.matrix = [1, 1, 1, 1, 0.7, -1, -1, -1, -1];
  }
}

/**
 * Filter type
 * @param {String} type
 * @default
 */
Emboss.prototype.type = 'Emboss';

export default Emboss;
