/**
 * @author NHN. FE Development Team <dl_javascript@nhn.com>
 * @fileoverview Adapters over the fabric APIs whose shape changes between majors
 */
import { fabric } from 'fabric';

/**
 * The fabric APIs below were removed, renamed or made promise-based in fabric 6.
 * Routing every call site through this module keeps the rest of the editor on
 * one stable signature, so a fabric major upgrade is a change to this file
 * rather than a change spread over twenty.
 *
 * Current target: fabric 4.
 */

/**
 * Load an image from a url as a fabric.Image
 * fabric 6+: fromURL(url, { crossOrigin }, options) already returns a promise.
 * @param {string} url - Image url
 * @param {Object} [options] - fabric.Image options, including crossOrigin
 * @returns {Promise<fabric.Image>}
 */
export function loadImageFromURL(url, options = {}) {
  return new Promise((resolve) => {
    fabric.Image.fromURL(url, resolve, options);
  });
}

/**
 * Set the background image of a canvas
 * fabric 6+: `canvas.backgroundImage = image` plus an explicit render, with the
 * image loaded beforehand.
 * @param {fabric.Canvas} canvas - Canvas to set the background image on
 * @param {fabric.Image|string} img - fabric.Image instance or image url
 * @param {Object} [options] - fabric.Image options, including crossOrigin
 * @returns {Promise<fabric.Image>} The background image as placed on the canvas
 */
export function setCanvasBackgroundImage(canvas, img, options = {}) {
  return new Promise((resolve) => {
    canvas.setBackgroundImage(img, () => resolve(canvas.backgroundImage), options);
  });
}

/**
 * Clone a fabric object
 * fabric 6+: clone() returns a promise.
 * @param {fabric.Object} object - Object to clone
 * @returns {Promise<fabric.Object>}
 */
export function cloneObject(object) {
  return new Promise((resolve) => {
    object.clone(resolve);
  });
}

/**
 * Get the pointer position of an event in canvas (scene) coordinates
 * fabric 6+: getPointer() was split into getScenePoint() and getViewportPoint().
 * @param {fabric.Canvas} canvas - Canvas the event happened on
 * @param {Event} event - Pointer event
 * @returns {{x: number, y: number}}
 */
export function getScenePointer(canvas, event) {
  return canvas.getPointer(event);
}

/**
 * Rotate a point around an origin
 * fabric 6+: fabric.util.rotatePoint was removed in favour of rotateVector.
 * @param {fabric.Point} point - Point to rotate
 * @param {fabric.Point} origin - Point to rotate around
 * @param {number} radians - Angle to rotate by
 * @returns {fabric.Point}
 */
export function rotatePointAround(point, origin, radians) {
  return fabric.util.rotatePoint(point, origin, radians);
}

/**
 * Get a fabric image filter class by name
 * fabric 6+: the filters live on the top-level `filters` export, not on Image.
 * @param {string} name - Filter class name, e.g. 'Blur'
 * @returns {?Function} Filter class, or undefined when there is no such filter
 */
export function getImageFilterClass(name) {
  return fabric.Image.filters[name];
}

/**
 * Register a custom image filter class under a name
 * fabric 6+: also needs a classRegistry entry so the filter survives
 * toObject/fromObject.
 * @param {string} name - Filter class name
 * @param {Function} FilterClass - Filter class
 */
export function registerImageFilterClass(name, FilterClass) {
  fabric.Image.filters[name] = FilterClass;
}

/**
 * Enable or disable WebGL filtering
 * fabric 6+: moved to the `config` export.
 * @param {boolean} enabled - Whether WebGL filtering is enabled
 */
export function setGlFilteringEnabled(enabled) {
  fabric.enableGLFiltering = enabled;
}

/**
 * Set the default objectCaching for every fabric object
 * fabric 6+: per-class defaults live on FabricObject.ownDefaults.
 * @param {boolean} enabled - Whether objects cache their rendering
 */
export function setObjectCachingDefault(enabled) {
  fabric.Object.prototype.objectCaching = enabled;
}
