/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "./app/components/main.js");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./app/components/accordion/accordion.js":
/*!***********************************************!*\
  !*** ./app/components/accordion/accordion.js ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Accordion = function () {
    function Accordion() {
        _classCallCheck(this, Accordion);

        this.accordion = $('[data-accordion]');
        this.accordionItem = this.accordion.find('[data-accordion-item]');
        this.initialize();
    }

    _createClass(Accordion, [{
        key: 'initialize',
        value: function initialize() {
            this.accordionItem.each(function () {
                var el = $(this);
                var header = el.find('[data-accordion-header]');
                var body = el.find('[data-accordion-body]');

                header.click(function () {
                    body.slideToggle(300);
                    body.toggleClass('accordion__body_open');
                    header.toggleClass('accordion__header_open');
                });
            });
        }
    }]);

    return Accordion;
}();

new Accordion();

/***/ }),

/***/ "./app/components/autocomplete/autocomplete.js":
/*!*****************************************************!*\
  !*** ./app/components/autocomplete/autocomplete.js ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Autocomplete = function () {
  function Autocomplete() {
    _classCallCheck(this, Autocomplete);

    this.autocomplete = $('[data-autocomplete]');
    this.autocompleteCity = $('[data-autocomplete-city]');
    this.initialize();
  }

  _createClass(Autocomplete, [{
    key: 'initialize',
    value: function initialize() {
      if (this.autocomplete.length) {}

      if (this.autocompleteCity.length) {
        var searchResult = [];

        this.autocompleteCity.keyup(function () {
          //по мере ввода фразы, событие будет срабатывать всякий раз
          var searchQuery = $(this).val();
          //массив, в который будем записывать результаты поиска
          searchResult = [];
          //делаем запрос к геокодеру
          $.getJSON('http://geocode-maps.yandex.ru/1.x/?format=json&geocode=' + searchQuery, function (data) {
            //геокодер возвращает объект, который содержит в себе результаты поиска
            //для каждого результата возвращаются географические координаты и некоторая дополнительная информация
            //ответ геокодера легко посмотреть с помощью console.log();
            for (var i = 0; i < data.response.GeoObjectCollection.featureMember.length; i++) {
              //записываем в массив результаты, которые возвращает нам геокодер
              searchResult.push({
                label: data.response.GeoObjectCollection.featureMember[i].GeoObject.description + ' - ' + data.response.GeoObjectCollection.featureMember[i].GeoObject.name,
                value: data.response.GeoObjectCollection.featureMember[i].GeoObject.name,
                longlat: data.response.GeoObjectCollection.featureMember[i].GeoObject.Point.pos });
            }

            console.log(searchResult);
            //подключаем к текстовому полю виджет autocomplete
            this.autocompleteCity.autocomplete({
              //в качестве источника результатов указываем массив searchResult
              source: searchResult,
              select: function select(event, ui) {
                //это событие срабатывает при выборе нужного результата
                console.log(ui.item);
                var longlat = ui.item.longlat.split(" ");

                var myPlacemark = new ymaps.Placemark([longlat[1], longlat[0]], {
                  balloonContentBody: ui.item.label,
                  hintContent: ui.item.label
                });
                map.geoObjects.add(myPlacemark);
                map.setCenter([longlat[1], longlat[0]], 13);

                locationChooser($('#locationChooser'));
              }
            });

            $('.ui-autocomplete').width(this.autocompleteCity.width());
          });
        });

        $.extend($.ui.autocomplete, {
          escapeRegex: function escapeRegex(value) {
            return value.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g, "\\$&");
          },
          filter: function filter(array, term) {
            var matcher = new RegExp($.ui.autocomplete.escapeRegex(term), "i");
            return $.grep(array, function (value) {
              return matcher.test(value.label || value.value || value);
            });
          }
        });
      }
    }
  }]);

  return Autocomplete;
}();

new Autocomplete();

/***/ }),

/***/ "./app/components/config/base.js":
/*!***************************************!*\
  !*** ./app/components/config/base.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


// стилизация элементов форм

$('input:not(.js-switch), select').styler();

// маска в инпутах
$('[data-date]').mask("99/99/9999");
$('[data-phone]').mask("(999) 999-9999");
$('[data-tin]').mask("99-9999999");
$('[data-ssn]').mask("999-99-9999");

$('[data-date-completed]').mask("99/99/9999", {
    placeholder: " ",
    completed: function completed() {
        alert("You typed the following: " + $(this).val());
    },
    autoclear: false
});

$.mask.definitions['~'] = '[+-]';
$('[data-phone-definitions]').mask("~9.99 ~9.99 999");

// Валидация форм
$('[data-validate]').validate({
    errorClass: "invalid",
    validClass: "success",
    rules: {
        name: "required",
        email: {
            required: true,
            email: true
        },
        confirm: {
            equalTo: "#password"
        }
    },
    messages: {
        name: "Please specify your name",
        email: {
            required: "We need your email address to contact you",
            email: "Your email address must be in the format of name@domain.com"
        }
    }
});

/***/ }),

/***/ "./app/components/counter/counter.js":
/*!*******************************************!*\
  !*** ./app/components/counter/counter.js ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Counter = function () {
    function Counter() {
        _classCallCheck(this, Counter);

        this.counter = $('[data-counter]');
        this.initialize();
    }

    _createClass(Counter, [{
        key: "initialize",
        value: function initialize() {

            this.counter.each(function () {
                var counter = $(this);
                var input = counter.find("[data-counter-input]");
                var minus = counter.find("[data-counter-minus]");
                var plus = counter.find("[data-counter-plus]");

                var min = parseInt(input.attr('min'));
                var max = parseInt(input.attr('max'));

                plus.click(function add() {
                    var $input = input;
                    var a = $input.val();

                    if (a < max) {
                        a++;
                    }

                    minus.attr("disabled", !a);
                    $input.val(a);
                });

                minus.attr("disabled", !input);

                minus.click(function minusButton() {
                    var $input = input;
                    var b = $input.val();
                    if (b > min) {
                        b--;
                        $input.val(b);
                    } else {
                        minus.attr("disabled", true);
                    }
                });

                input.on('change keyup focus', function () {
                    var removeLetters = $(this).val().replace(/[^0-9]/g, '');
                    $(this).val(removeLetters);
                });
            });
        }
    }]);

    return Counter;
}();

new Counter();

/***/ }),

/***/ "./app/components/datepicker/datepicker.js":
/*!*************************************************!*\
  !*** ./app/components/datepicker/datepicker.js ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


$(function () {
    $('#date_range').datepicker({
        range: 'period', // режим - выбор периода
        numberOfMonths: 1,
        changeMonth: true,
        changeYear: true,
        onSelect: function onSelect(dateText, inst, extensionRange) {
            // extensionRange - объект расширения
            $('[name=startDate]').val(extensionRange.startDateText);
            $('[name=endDate]').val(extensionRange.endDateText);
        }
    });

    $('[data-range-icon]').click(function () {
        var el = $(this);
        var parent = el.closest('[data-range-calendar]');

        parent.toggleClass('open');
    });

    $('[data-range]').datepicker('setDate', ['+4d', '+8d']);

    // объект расширения (хранит состояние календаря)
    var extensionRange = $('#date_range').datepicker('widget').data('datepickerExtensionRange');
    if (extensionRange.startDateText) $('[name=startDate]').val(extensionRange.startDateText);
    if (extensionRange.endDateText) $('[name=endDate]').val(extensionRange.endDateText);
});

$(document).mouseup(function (e) {
    var div = $("[data-range-calendar]");
    if (!div.is(e.target) && div.has(e.target).length === 0) {
        div.removeClass('open');
    }
});

/***/ }),

/***/ "./app/components/hamburger/hamburger.js":
/*!***********************************************!*\
  !*** ./app/components/hamburger/hamburger.js ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Hamburger = function () {
    function Hamburger() {
        _classCallCheck(this, Hamburger);

        this.hamburger = $('[data-hamburger]');
        this.initialize();
    }

    _createClass(Hamburger, [{
        key: 'initialize',
        value: function initialize() {
            this.hamburger.click(function () {
                $(this).addClass('open');
                $('[data-menu-mobile]').addClass('open');
                $('.menu-mobile__bg').addClass('open');
            });
        }
    }]);

    return Hamburger;
}();

$('[data-close]').click(function () {
    $('[data-menu-mobile]').removeClass('open');
    $('.menu-mobile__bg').removeClass('open');
    $('[data-hamburger]').removeClass('open');
});

new Hamburger();

/***/ }),

/***/ "./app/components/header/header.js":
/*!*****************************************!*\
  !*** ./app/components/header/header.js ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Header = function () {
    function Header() {
        _classCallCheck(this, Header);

        this.header = $('[data-header-scroll]');
        this.headerDown = $('[data-header-scroll-down]');
        this.initialize();
    }

    _createClass(Header, [{
        key: 'initialize',
        value: function initialize() {

            var header = this.header;
            var headerDown = this.headerDown;
            var tempScrollTop,
                currentScrollTop,
                tempScrollTopDown = 0;

            // Обычный скролл, шапка фиксируется ниже высоты vh
            function scroll() {
                var vh = $(window).height();
                currentScrollTop = $(window).scrollTop();

                var vh = 0;

                if (currentScrollTop > vh) {
                    header.addClass('fixed');
                } else {
                    header.removeClass('fixed');
                }
            }

            // Шапка фиксорованна только при скролле вниз
            function scrollDown() {
                var vh = $(window).height();
                currentScrollTop = $(window).scrollTop();

                if (tempScrollTop < currentScrollTop) {
                    //scrolling down
                    if (currentScrollTop > vh) {
                        headerDown.addClass('fixed');
                    }
                } else {
                    //scrolling up
                    headerDown.removeClass('fixed');
                    tempScrollTopDown = tempScrollTop;
                }

                tempScrollTop = currentScrollTop;
            }

            $(window).scroll(function () {

                if (header.length) {
                    scroll();
                }

                if (headerDown.length) {
                    scrollDown();
                }
            });
        }
    }]);

    return Header;
}();

new Header();

/***/ }),

/***/ "./app/components/libs/jquery.datepicker.extension.range.min.js":
/*!**********************************************************************!*\
  !*** ./app/components/libs/jquery.datepicker.extension.range.min.js ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (obj) { return typeof obj; } : function (obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; };

/* jQuery ui-datepicker extension */

/**
 *
 * https://gist.github.com/Artemeey/8bacd37964a8069a2eeee8c9b0bd2e44/
 *
 * Version: 1.0 (15.06.2016)
 * Requires: jQuery v1.8+
 * Requires: jQuery-UI v1.10+
 *
 * Copyright (c) 2016 Artemeey
 * Under MIT and GPL licenses:
 *  http://www.opensource.org/licenses/mit-license.php
 *  http://www.gnu.org/licenses/gpl.html
 *
 * sample:
 * $('.datepicker').datepicker({
		range:'period', // 'period' or 'multiple'
		onSelect:function(dateText, inst, extensionRange){
			// range - new argument!
			switch(inst.settings.range){
				case 'period':
					console.log(extensionRange.startDateText);
					console.log(extensionRange.endDateText);
					console.log(extensionRange.startDate);
					console.log(extensionRange.endDate);
					break;
				case 'multiple':
					console.log(extensionRange.dates); // object, width UTC-TIME keys
					console.log(extensionRange.datesText); // object, width UTC-TIME keys
					break;
			}
		}
	});
 *
 * extension styles:
 * .selected
 * .selected-start
 * .selected-end
 * .first-of-month
 * .last-of-month
 *
 */

$.datepicker._get_original = $.datepicker._get, $.datepicker._get = function (t, e) {
  var i = $.datepicker._get_original(t, e),
      a = t.settings.range;if (!a) return i;var s = this;switch (a) {case "period":case "multiple":
      var n = $(this.dpDiv).data("datepickerExtensionRange");switch (n || (n = new _datepickerExtension(), $(this.dpDiv).data("datepickerExtensionRange", n)), n.range = a, n.range_multiple_max = t.settings.range_multiple_max || 0, e) {case "onSelect":
          var r = i;r || (r = function r() {}), i = function i(t, e) {
            n.onSelect(t, e), r(t, e, n), s._datepickerShowing = !1, setTimeout(function () {
              s._updateDatepicker(e), s._datepickerShowing = !0;
            }), n.setClassActive(e);
          };break;case "beforeShowDay":
          var r = i;r || (r = function r() {
            return [!0, ""];
          }), i = function i(t) {
            var e = r(t);return e = n.fillDay(t, e);
          };break;case "beforeShow":
          var r = i;r || (r = function r() {}), i = function i(t, e) {
            r(t, e), n.setClassActive(e);
          };break;case "onChangeMonthYear":
          var r = i;r || (r = function r() {}), i = function i(t, e, _i) {
            r(t, e, _i), n.setClassActive(_i);
          };}}return i;
}, $.datepicker._setDate_original = $.datepicker._setDate, $.datepicker._setDate = function (t, e, i) {
  var a = t.settings.range;if (!a) return $.datepicker._setDate_original(t, e, i);var s = this.dpDiv.data("datepickerExtensionRange");if (!s) return $.datepicker._setDate_original(t, e, i);switch (a) {case "period":
      ("object" != (typeof e === "undefined" ? "undefined" : _typeof(e)) || void 0 == e.length) && (e = [e, e]), s.step = 0, $.datepicker._setDate_original(t, e[0], i), s.startDate = this._getDate(t), s.startDateText = this._formatDate(t), $.datepicker._setDate_original(t, e[1], i), s.endDate = this._getDate(t), s.endDateText = this._formatDate(t), s.setClassActive(t);break;case "multiple":
      ("object" != (typeof e === "undefined" ? "undefined" : _typeof(e)) || void 0 == e.length) && (e = [e]), s.dates = [], s.datesText = [];var n = this;$.map(e, function (e) {
        $.datepicker._setDate_original(t, e, i), s.dates.push(n._getDate(t)), s.datesText.push(n._formatDate(t));
      }), s.setClassActive(t);}
};var _datepickerExtension = function _datepickerExtension() {
  this.range = !1, this.range_multiple_max = 0, this.step = 0, this.dates = [], this.datesText = [], this.startDate = null, this.endDate = null, this.startDateText = "", this.endDateText = "", this.onSelect = function (t, e) {
    switch (this.range) {case "period":
        return this.onSelectPeriod(t, e);case "multiple":
        return this.onSelectMultiple(t, e);}
  }, this.onSelectPeriod = function (t, e) {
    this.step++, this.step %= 2, this.step ? (this.startDate = this.getSelectedDate(e), this.endDate = this.startDate, this.startDateText = t, this.endDateText = this.startDateText) : (this.endDate = this.getSelectedDate(e), this.endDateText = t, this.startDate.getTime() > this.endDate.getTime() && (this.endDate = this.startDate, this.startDate = this.getSelectedDate(e), this.endDateText = this.startDateText, this.startDateText = t));
  }, this.onSelectMultiple = function (t, e) {
    var i = this.getSelectedDate(e),
        a = -1;$.map(this.dates, function (t, e) {
      t.getTime() == i.getTime() && (a = e);
    });var s = $.inArray(t, this.datesText);-1 != a ? this.dates.splice(a, 1) : this.dates.push(i), -1 != s ? this.datesText.splice(s, 1) : this.datesText.push(t), this.range_multiple_max && this.dates.length > this.range_multiple_max && (this.dates.splice(0, 1), this.datesText.splice(0, 1));
  }, this.fillDay = function (t, e) {
    var i = e[1];switch (1 == t.getDate() && (i += " first-of-month"), t.getDate() == new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate() && (i += " last-of-month"), e[1] = i.trim(), this.range) {case "period":
        return this.fillDayPeriod(t, e);case "multiple":
        return this.fillDayMultiple(t, e);}
  }, this.fillDayPeriod = function (t, e) {
    if (!this.startDate || !this.endDate) return e;var i = e[1];return t >= this.startDate && t <= this.endDate && (i += " selected"), t.getTime() == this.startDate.getTime() && (i += " selected-start"), t.getTime() == this.endDate.getTime() && (i += " selected-end"), e[1] = i.trim(), e;
  }, this.fillDayMultiple = function (t, e) {
    var i = e[1],
        a = !1;return $.map(this.dates, function (e) {
      e.getTime() == t.getTime() && (a = !0);
    }), a && (i += " selected selected-start selected-end"), e[1] = i.trim(), e;
  }, this.getSelectedDate = function (t) {
    return new Date(t.selectedYear, t.selectedMonth, t.selectedDay);
  }, this.setClassActive = function (t) {
    var e = this;setTimeout(function () {
      $("td.selected > *", t.dpDiv).addClass("ui-state-active"), "multiple" == e.range && $("td:not(.selected)", t.dpDiv).removeClass("ui-datepicker-current-day").children().removeClass("ui-state-active");
    });
  };
};

/***/ }),

/***/ "./app/components/main.js":
/*!********************************!*\
  !*** ./app/components/main.js ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


__webpack_require__(/*! ./config/base.js */ "./app/components/config/base.js");

__webpack_require__(/*! ./accordion/accordion */ "./app/components/accordion/accordion.js");

__webpack_require__(/*! ./autocomplete/autocomplete */ "./app/components/autocomplete/autocomplete.js");

__webpack_require__(/*! ./hamburger/hamburger */ "./app/components/hamburger/hamburger.js");

__webpack_require__(/*! ./header/header */ "./app/components/header/header.js");

__webpack_require__(/*! ./map/map */ "./app/components/map/map.js");

__webpack_require__(/*! ./menu/menu */ "./app/components/menu/menu.js");

__webpack_require__(/*! ./datepicker/datepicker */ "./app/components/datepicker/datepicker.js");

__webpack_require__(/*! ./pagination/pagination */ "./app/components/pagination/pagination.js");

__webpack_require__(/*! ./tabs/tabs */ "./app/components/tabs/tabs.js");

__webpack_require__(/*! ./counter/counter */ "./app/components/counter/counter.js");

__webpack_require__(/*! ./popup/popup */ "./app/components/popup/popup.js");

__webpack_require__(/*! ./slider/slider */ "./app/components/slider/slider.js");

__webpack_require__(/*! ./libs/jquery.datepicker.extension.range.min */ "./app/components/libs/jquery.datepicker.extension.range.min.js");

/***/ }),

/***/ "./app/components/map/map.js":
/*!***********************************!*\
  !*** ./app/components/map/map.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Map = function () {
    function Map() {
        _classCallCheck(this, Map);

        this.map = $('[data-map]');
        this.initialize();
    }

    _createClass(Map, [{
        key: 'initialize',
        value: function initialize() {
            if (this.map.length) {}
        }
    }]);

    return Map;
}();

new Map();

/***/ }),

/***/ "./app/components/menu/menu.js":
/*!*************************************!*\
  !*** ./app/components/menu/menu.js ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Menu = function () {
    function Menu() {
        _classCallCheck(this, Menu);

        this.scrollto = $('[data-scroll-to]');
        this.scrolltoSingle = $('[data-scroll-to-single]');
        this.initialize();
    }

    _createClass(Menu, [{
        key: 'initialize',
        value: function initialize() {

            // Если существует меню со ссылками якорями
            if (this.scrollto.length) {
                this.scrollto.each(function () {
                    var nav = $(this);
                    var el = nav.find('a');

                    el.click(function (e) {
                        var el = $(this);
                        scrollEl(el, e);
                    });
                });
            }

            // Отдельная ссылка - якорь к блоку
            if (this.scrolltoSingle.length) {
                this.scrolltoSingle.click(function (e) {
                    var el = $(this);
                    scrollEl(el, e);
                });
            }

            function scrollEl(el, e) {
                var target = el.attr('href');
                var partTop = $(target).offset().top;

                $('html, body').animate({ scrollTop: partTop + 'px' }, 500);

                e.preventDefault;
            }
        }
    }]);

    return Menu;
}();

new Menu();

/***/ }),

/***/ "./app/components/pagination/pagination.js":
/*!*************************************************!*\
  !*** ./app/components/pagination/pagination.js ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Pagination = function () {
  function Pagination() {
    _classCallCheck(this, Pagination);

    this.initialize();
  }

  _createClass(Pagination, [{
    key: "initialize",
    value: function initialize() {}
  }]);

  return Pagination;
}();

new Pagination();

/***/ }),

/***/ "./app/components/popup/popup.js":
/*!***************************************!*\
  !*** ./app/components/popup/popup.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Popap = function () {
    function Popap() {
        _classCallCheck(this, Popap);

        this.popupImageSingle = $('[data-popup-image-single]');
        this.popupImageGalery = $('[data-popup-image-galery]');
        this.popupVideo = $('[data-popup-video]');
        this.popupModal = $('[data-popup-modal]');
        this.popupAjax = $('[data-popup-ajax]');
        this.popupAjaxTop = $('[data-popup-ajax-top]');

        this.initialize();
    }

    _createClass(Popap, [{
        key: 'initialize',
        value: function initialize() {
            var _popupModal$magnificP;

            // открытие фото
            this.popupImageSingle.magnificPopup({
                type: 'image',
                closeOnContentClick: true,
                closeBtnInside: false,
                fixedContentPos: true,
                mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
                image: {
                    verticalFit: true
                },
                zoom: {
                    enabled: true,
                    duration: 300 // don't foget to change the duration also in CSS
                }
            });

            // открытие галереи фото
            this.popupImageGalery.magnificPopup({
                delegate: 'a',
                type: 'image',
                tLoading: 'Loading image #%curr%...',
                mainClass: 'mfp-img-mobile',
                gallery: {
                    enabled: true,
                    navigateByImgClick: true,
                    preload: [0, 1] // Will preload 0 - before current, and 1 after the current image
                },
                image: {
                    tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
                    titleSrc: function titleSrc(item) {
                        return item.el.attr('title') + '<small>by Marsel Van Oosten</small>';
                    }
                }
            });

            // открытие видео или карты
            this.popupVideo.magnificPopup({
                disableOn: 700,
                type: 'iframe',
                mainClass: 'mfp-fade',
                removalDelay: 160,
                preloader: false,
                fixedContentPos: false
            });

            // Модальное окно
            this.popupModal.magnificPopup((_popupModal$magnificP = {
                type: 'inline',
                focus: '#name',
                closeOnContentClick: true,
                preloader: false
            }, _defineProperty(_popupModal$magnificP, 'focus', '#username'), _defineProperty(_popupModal$magnificP, 'modal', true), _defineProperty(_popupModal$magnificP, 'callbacks', {
                beforeOpen: function beforeOpen() {
                    if ($(window).width() < 700) {
                        this.st.focus = false;
                    } else {
                        this.st.focus = '#name';
                    }
                }
            }), _popupModal$magnificP));

            // Модальное окно с подгрузкой данных через ajax
            this.popupAjax.magnificPopup({
                type: 'ajax'
            });

            // Модальное окно с подгрузкой данных через ajax - фиксированно сверху и имеет свою прокрутку
            this.popupAjaxTop.magnificPopup({
                type: 'ajax',
                alignTop: true,
                overflowY: 'scroll'
            });
        }
    }]);

    return Popap;
}();

new Popap();

/***/ }),

/***/ "./app/components/slider/slider.js":
/*!*****************************************!*\
  !*** ./app/components/slider/slider.js ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Slider = function () {
    function Slider() {
        _classCallCheck(this, Slider);

        this.slider = $('[data-slider]');
        this.sliderCarousel = $('[data-slider-carousel]');
        this.initialize();
    }

    _createClass(Slider, [{
        key: 'initialize',
        value: function initialize() {
            var mySwiper = new Swiper('[data-slider]', {
                // Optional parameters
                slidesPerView: 4,
                spaceBetween: 30,
                freeMode: true,
                loop: false,

                // If we need pagination
                pagination: {
                    el: '.swiper-pagination'
                },

                // Navigation arrows
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev'
                },

                // And if we need scrollbar
                scrollbar: {
                    el: '.swiper-scrollbar'
                }
            });
            var swiperEvents = new Swiper('[data-slider-events]', {
                loop: true,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true
                }
            });
            var swiperNews = new Swiper('[data-slider-news]', {
                loop: false,
                slidesPerView: 1,
                spaceBetween: 16,
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev'
                },
                breakpoints: {
                    1920: {
                        slidesPerView: 3,
                        spaceBetween: 30
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 10

                    },
                    320: {
                        slidesPerView: 1,
                        spaceBetween: 16,
                        freeMode: true,
                        loop: false
                    }

                }
            });
        }
    }]);

    return Slider;
}();

new Slider();

/***/ }),

/***/ "./app/components/tabs/tabs.js":
/*!*************************************!*\
  !*** ./app/components/tabs/tabs.js ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Tabs = function () {
    function Tabs() {
        _classCallCheck(this, Tabs);

        this.tabs = $('[data-tabs]');
        this.tabsSlider = $('[data-tabs-slider]');
        this.initialize();
    }

    _createClass(Tabs, [{
        key: 'initialize',
        value: function initialize() {
            if (this.tabs.length) {
                var tabs = this.tabs;

                $('[data-tabs-link]').click(function (e) {
                    var el = $(this);
                    var head = el.closest('[data-tabs-head]');
                    var link = head.find('[data-tabs-link]');
                    var index = el.parent().index();

                    var parent = el.closest('[data-tabs]');
                    var body = parent.find('[data-tabs-body]');
                    var item = body.children();

                    link.removeClass('active');
                    el.addClass('active');

                    item.removeClass('active');
                    item.eq(index).addClass('active');

                    e.preventDefault();
                });
            }

            if (this.tabsSlider.length) {
                var tabsSlider = this.tabsSlider;

                tabsSlider.each(function () {
                    var tabsS = $(this);
                    var head = tabsS.find('.tabs-slider__head');
                    var body = tabsS.find('.tabs-slider__body');
                    var active = 0;

                    if (tabsS.attr('data-tabs-init')) {
                        active = tabsS.attr('data-tabs-init');
                    }

                    if (!tabsS.hasClass('noactive')) {
                        body.children().eq(active).addClass('active');
                        head.children().eq(active).addClass('active');
                    }

                    head.find('.tabs-slider__head-link').click(function (e) {
                        var tab = $(this);
                        e.preventDefault();
                        tabClick(tab);
                    });
                });

                var ww = $(window).width();
                tabsHeader(ww);
                tabsBody();
            }

            // Клик по табу
            function tabClick(tab) {
                var tabs = tab.parents('[data-tabs-slider]');
                var tab = tab;
                var head = tabs.find('.js-tabs-head');
                var body = tabs.find('.js-tabs-body');
                var child = head.children();
                var slider = head.find('.slick-list');

                if (!slider.length) {
                    var num = tab.parent().index();
                    body.slick('slickGoTo', num, false);
                } else {
                    var num = tab.parents('.slick-slide').index();
                }

                child.removeClass('active');
                child.eq(num).addClass('active');
            }

            // генерация заголовка табов в слайдер
            function tabsHeader(ww) {
                var ww = ww;
                var head = $('.js-tabs-head');
                var slider = head.find('.slick-list');

                if (ww < 1024) {
                    if (!head.hasClass('js-not-slider')) {
                        if (!slider.length) {
                            head.slick({
                                infinite: true,
                                slidesToShow: 1,
                                slidesToScroll: 1,
                                arrows: true
                            }).on('afterChange', function (event, slick, currentSlide, nextSlide) {
                                var tab = head.find('.tabs-slider__head-link').eq(currentSlide);
                                var tabs = tab.parents('[data-tabs-slider]');
                                var body = tabs.find('.js-tabs-body');
                                var num = tab.parents('.slick-slide').index();
                                tabClick(tab);
                                body.slick('slickGoTo', num, false);
                            });
                        }
                    }
                } else {
                    if (slider.length) {
                        head.slick('unslick');
                    }
                }
            }

            function tabsBody() {
                var body = $('.js-tabs-body');
                var head = $('.js-tabs-head');
                var slider = body.find('.slick-list');
                var tasliderH = head.find('.slick-list');

                if (!body.hasClass('js-not-slider')) {
                    if (!slider.length) {
                        body.slick({
                            infinite: true,
                            slidesToShow: 1,
                            slidesToScroll: 1,
                            arrows: true
                        }).on('afterChange', function (event, slick, currentSlide, nextSlide) {
                            var head = $('.js-tabs-head');
                            var tab = head.find('.tabs-slider__head-link').eq(currentSlide);
                            var tabs = tab.parents('[data-tabs-slider]');
                            var body = tabs.find('.js-tabs-body');
                            var num = tab.parents('.slick-slide').index();
                            tabClick(tab);
                            body.slick('slickGoTo', num, false);
                            if (tasliderH.length) {
                                head.slick('slickGoTo', num, false);
                            }
                        });
                    }
                }
            }
        }
    }]);

    return Tabs;
}();

new Tabs();

/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vYXBwL2NvbXBvbmVudHMvYWNjb3JkaW9uL2FjY29yZGlvbi5qcyIsIndlYnBhY2s6Ly8vLi9hcHAvY29tcG9uZW50cy9hdXRvY29tcGxldGUvYXV0b2NvbXBsZXRlLmpzIiwid2VicGFjazovLy8uL2FwcC9jb21wb25lbnRzL2NvbmZpZy9iYXNlLmpzIiwid2VicGFjazovLy8uL2FwcC9jb21wb25lbnRzL2NvdW50ZXIvY291bnRlci5qcyIsIndlYnBhY2s6Ly8vLi9hcHAvY29tcG9uZW50cy9kYXRlcGlja2VyL2RhdGVwaWNrZXIuanMiLCJ3ZWJwYWNrOi8vLy4vYXBwL2NvbXBvbmVudHMvaGFtYnVyZ2VyL2hhbWJ1cmdlci5qcyIsIndlYnBhY2s6Ly8vLi9hcHAvY29tcG9uZW50cy9oZWFkZXIvaGVhZGVyLmpzIiwid2VicGFjazovLy8uL2FwcC9jb21wb25lbnRzL2xpYnMvanF1ZXJ5LmRhdGVwaWNrZXIuZXh0ZW5zaW9uLnJhbmdlLm1pbi5qcyIsIndlYnBhY2s6Ly8vLi9hcHAvY29tcG9uZW50cy9tYWluLmpzIiwid2VicGFjazovLy8uL2FwcC9jb21wb25lbnRzL21hcC9tYXAuanMiLCJ3ZWJwYWNrOi8vLy4vYXBwL2NvbXBvbmVudHMvbWVudS9tZW51LmpzIiwid2VicGFjazovLy8uL2FwcC9jb21wb25lbnRzL3BhZ2luYXRpb24vcGFnaW5hdGlvbi5qcyIsIndlYnBhY2s6Ly8vLi9hcHAvY29tcG9uZW50cy9wb3B1cC9wb3B1cC5qcyIsIndlYnBhY2s6Ly8vLi9hcHAvY29tcG9uZW50cy9zbGlkZXIvc2xpZGVyLmpzIiwid2VicGFjazovLy8uL2FwcC9jb21wb25lbnRzL3RhYnMvdGFicy5qcyJdLCJuYW1lcyI6WyJBY2NvcmRpb24iLCJhY2NvcmRpb24iLCIkIiwiYWNjb3JkaW9uSXRlbSIsImZpbmQiLCJpbml0aWFsaXplIiwiZWFjaCIsImVsIiwiaGVhZGVyIiwiYm9keSIsImNsaWNrIiwic2xpZGVUb2dnbGUiLCJ0b2dnbGVDbGFzcyIsIkF1dG9jb21wbGV0ZSIsImF1dG9jb21wbGV0ZSIsImF1dG9jb21wbGV0ZUNpdHkiLCJsZW5ndGgiLCJzZWFyY2hSZXN1bHQiLCJrZXl1cCIsInNlYXJjaFF1ZXJ5IiwidmFsIiwiZ2V0SlNPTiIsImRhdGEiLCJpIiwicmVzcG9uc2UiLCJHZW9PYmplY3RDb2xsZWN0aW9uIiwiZmVhdHVyZU1lbWJlciIsInB1c2giLCJsYWJlbCIsIkdlb09iamVjdCIsImRlc2NyaXB0aW9uIiwibmFtZSIsInZhbHVlIiwibG9uZ2xhdCIsIlBvaW50IiwicG9zIiwiY29uc29sZSIsImxvZyIsInNvdXJjZSIsInNlbGVjdCIsImV2ZW50IiwidWkiLCJpdGVtIiwic3BsaXQiLCJteVBsYWNlbWFyayIsInltYXBzIiwiUGxhY2VtYXJrIiwiYmFsbG9vbkNvbnRlbnRCb2R5IiwiaGludENvbnRlbnQiLCJtYXAiLCJnZW9PYmplY3RzIiwiYWRkIiwic2V0Q2VudGVyIiwibG9jYXRpb25DaG9vc2VyIiwid2lkdGgiLCJleHRlbmQiLCJlc2NhcGVSZWdleCIsInJlcGxhY2UiLCJmaWx0ZXIiLCJhcnJheSIsInRlcm0iLCJtYXRjaGVyIiwiUmVnRXhwIiwiZ3JlcCIsInRlc3QiLCJzdHlsZXIiLCJtYXNrIiwicGxhY2Vob2xkZXIiLCJjb21wbGV0ZWQiLCJhbGVydCIsImF1dG9jbGVhciIsImRlZmluaXRpb25zIiwidmFsaWRhdGUiLCJlcnJvckNsYXNzIiwidmFsaWRDbGFzcyIsInJ1bGVzIiwiZW1haWwiLCJyZXF1aXJlZCIsImNvbmZpcm0iLCJlcXVhbFRvIiwibWVzc2FnZXMiLCJDb3VudGVyIiwiY291bnRlciIsImlucHV0IiwibWludXMiLCJwbHVzIiwibWluIiwicGFyc2VJbnQiLCJhdHRyIiwibWF4IiwiJGlucHV0IiwiYSIsIm1pbnVzQnV0dG9uIiwiYiIsIm9uIiwicmVtb3ZlTGV0dGVycyIsImRhdGVwaWNrZXIiLCJyYW5nZSIsIm51bWJlck9mTW9udGhzIiwiY2hhbmdlTW9udGgiLCJjaGFuZ2VZZWFyIiwib25TZWxlY3QiLCJkYXRlVGV4dCIsImluc3QiLCJleHRlbnNpb25SYW5nZSIsInN0YXJ0RGF0ZVRleHQiLCJlbmREYXRlVGV4dCIsInBhcmVudCIsImNsb3Nlc3QiLCJkb2N1bWVudCIsIm1vdXNldXAiLCJlIiwiZGl2IiwiaXMiLCJ0YXJnZXQiLCJoYXMiLCJyZW1vdmVDbGFzcyIsIkhhbWJ1cmdlciIsImhhbWJ1cmdlciIsImFkZENsYXNzIiwiSGVhZGVyIiwiaGVhZGVyRG93biIsInRlbXBTY3JvbGxUb3AiLCJjdXJyZW50U2Nyb2xsVG9wIiwidGVtcFNjcm9sbFRvcERvd24iLCJzY3JvbGwiLCJ2aCIsIndpbmRvdyIsImhlaWdodCIsInNjcm9sbFRvcCIsInNjcm9sbERvd24iLCJfZ2V0X29yaWdpbmFsIiwiX2dldCIsInQiLCJzZXR0aW5ncyIsInMiLCJuIiwiZHBEaXYiLCJfZGF0ZXBpY2tlckV4dGVuc2lvbiIsInJhbmdlX211bHRpcGxlX21heCIsInIiLCJfZGF0ZXBpY2tlclNob3dpbmciLCJzZXRUaW1lb3V0IiwiX3VwZGF0ZURhdGVwaWNrZXIiLCJzZXRDbGFzc0FjdGl2ZSIsImZpbGxEYXkiLCJfc2V0RGF0ZV9vcmlnaW5hbCIsIl9zZXREYXRlIiwic3RlcCIsInN0YXJ0RGF0ZSIsIl9nZXREYXRlIiwiX2Zvcm1hdERhdGUiLCJlbmREYXRlIiwiZGF0ZXMiLCJkYXRlc1RleHQiLCJvblNlbGVjdFBlcmlvZCIsIm9uU2VsZWN0TXVsdGlwbGUiLCJnZXRTZWxlY3RlZERhdGUiLCJnZXRUaW1lIiwiaW5BcnJheSIsInNwbGljZSIsImdldERhdGUiLCJEYXRlIiwiZ2V0RnVsbFllYXIiLCJnZXRNb250aCIsInRyaW0iLCJmaWxsRGF5UGVyaW9kIiwiZmlsbERheU11bHRpcGxlIiwic2VsZWN0ZWRZZWFyIiwic2VsZWN0ZWRNb250aCIsInNlbGVjdGVkRGF5IiwiY2hpbGRyZW4iLCJNYXAiLCJNZW51Iiwic2Nyb2xsdG8iLCJzY3JvbGx0b1NpbmdsZSIsIm5hdiIsInNjcm9sbEVsIiwicGFydFRvcCIsIm9mZnNldCIsInRvcCIsImFuaW1hdGUiLCJwcmV2ZW50RGVmYXVsdCIsIlBhZ2luYXRpb24iLCJQb3BhcCIsInBvcHVwSW1hZ2VTaW5nbGUiLCJwb3B1cEltYWdlR2FsZXJ5IiwicG9wdXBWaWRlbyIsInBvcHVwTW9kYWwiLCJwb3B1cEFqYXgiLCJwb3B1cEFqYXhUb3AiLCJtYWduaWZpY1BvcHVwIiwidHlwZSIsImNsb3NlT25Db250ZW50Q2xpY2siLCJjbG9zZUJ0bkluc2lkZSIsImZpeGVkQ29udGVudFBvcyIsIm1haW5DbGFzcyIsImltYWdlIiwidmVydGljYWxGaXQiLCJ6b29tIiwiZW5hYmxlZCIsImR1cmF0aW9uIiwiZGVsZWdhdGUiLCJ0TG9hZGluZyIsImdhbGxlcnkiLCJuYXZpZ2F0ZUJ5SW1nQ2xpY2siLCJwcmVsb2FkIiwidEVycm9yIiwidGl0bGVTcmMiLCJkaXNhYmxlT24iLCJyZW1vdmFsRGVsYXkiLCJwcmVsb2FkZXIiLCJmb2N1cyIsImJlZm9yZU9wZW4iLCJzdCIsImFsaWduVG9wIiwib3ZlcmZsb3dZIiwiU2xpZGVyIiwic2xpZGVyIiwic2xpZGVyQ2Fyb3VzZWwiLCJteVN3aXBlciIsIlN3aXBlciIsInNsaWRlc1BlclZpZXciLCJzcGFjZUJldHdlZW4iLCJmcmVlTW9kZSIsImxvb3AiLCJwYWdpbmF0aW9uIiwibmF2aWdhdGlvbiIsIm5leHRFbCIsInByZXZFbCIsInNjcm9sbGJhciIsInN3aXBlckV2ZW50cyIsImNsaWNrYWJsZSIsInN3aXBlck5ld3MiLCJicmVha3BvaW50cyIsIlRhYnMiLCJ0YWJzIiwidGFic1NsaWRlciIsImhlYWQiLCJsaW5rIiwiaW5kZXgiLCJlcSIsInRhYnNTIiwiYWN0aXZlIiwiaGFzQ2xhc3MiLCJ0YWIiLCJ0YWJDbGljayIsInd3IiwidGFic0hlYWRlciIsInRhYnNCb2R5IiwicGFyZW50cyIsImNoaWxkIiwibnVtIiwic2xpY2siLCJpbmZpbml0ZSIsInNsaWRlc1RvU2hvdyIsInNsaWRlc1RvU2Nyb2xsIiwiYXJyb3dzIiwiY3VycmVudFNsaWRlIiwibmV4dFNsaWRlIiwidGFzbGlkZXJIIl0sIm1hcHBpbmdzIjoiO0FBQUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxrREFBMEMsZ0NBQWdDO0FBQzFFO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsZ0VBQXdELGtCQUFrQjtBQUMxRTtBQUNBLHlEQUFpRCxjQUFjO0FBQy9EOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpREFBeUMsaUNBQWlDO0FBQzFFLHdIQUFnSCxtQkFBbUIsRUFBRTtBQUNySTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBLG1DQUEyQiwwQkFBMEIsRUFBRTtBQUN2RCx5Q0FBaUMsZUFBZTtBQUNoRDtBQUNBO0FBQ0E7O0FBRUE7QUFDQSw4REFBc0QsK0RBQStEOztBQUVySDtBQUNBOzs7QUFHQTtBQUNBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0lDbEZNQSxTO0FBRUYseUJBQWM7QUFBQTs7QUFDVixhQUFLQyxTQUFMLEdBQWlCQyxFQUFFLGtCQUFGLENBQWpCO0FBQ0EsYUFBS0MsYUFBTCxHQUFxQixLQUFLRixTQUFMLENBQWVHLElBQWYsQ0FBb0IsdUJBQXBCLENBQXJCO0FBQ0EsYUFBS0MsVUFBTDtBQUNIOzs7O3FDQUVZO0FBQ1QsaUJBQUtGLGFBQUwsQ0FBbUJHLElBQW5CLENBQXdCLFlBQVc7QUFDL0Isb0JBQUlDLEtBQUtMLEVBQUUsSUFBRixDQUFUO0FBQ0Esb0JBQUlNLFNBQVNELEdBQUdILElBQUgsQ0FBUSx5QkFBUixDQUFiO0FBQ0Esb0JBQUlLLE9BQU9GLEdBQUdILElBQUgsQ0FBUSx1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VztBQUNIQyxzQ0FBVSxJQURQO0FBRUhDLDBDQUFjLENBRlg7QUFHSEMsNENBQWdCLENBSGI7QUFJSEMsb0NBQVE7QUFKTCx5QkFBWCxFQU1LbkssRUFOTCxDQU1RLGFBTlIsRUFNdUIsVUFBU3RELEtBQVQsRUFBZ0JxTixLQUFoQixFQUF1QkssWUFBdkIsRUFBcUNDLFNBQXJDLEVBQWdEO0FBQy9ELGdDQUFJckIsT0FBTzVPLEVBQUUsZUFBRixDQUFYO0FBQ0EsZ0NBQUltUCxNQUFNUCxLQUFLMU8sSUFBTCxDQUFVLHlCQUFWLEVBQXFDNk8sRUFBckMsQ0FBd0NpQixZQUF4QyxDQUFWO0FBQ0EsZ0NBQUl0QixPQUFPUyxJQUFJSyxPQUFKLENBQVksb0JBQVosQ0FBWDtBQUNBLGdDQUFJalAsT0FBT21PLEtBQUt4TyxJQUFMLENBQVUsZUFBVixDQUFYO0FBQ0EsZ0NBQUl3UCxNQUFNUCxJQUFJSyxPQUFKLENBQVksY0FBWixFQUE0QlYsS0FBNUIsRUFBVjtBQUNBTSxxQ0FBU0QsR0FBVDtBQUNBNU8saUNBQUtvUCxLQUFMLENBQVcsV0FBWCxFQUF3QkQsR0FBeEIsRUFBNkIsS0FBN0I7QUFDQSxnQ0FBSVEsVUFBVXBQLE1BQWQsRUFBc0I7QUFDbEI4TixxQ0FBS2UsS0FBTCxDQUFXLFdBQVgsRUFBd0JELEdBQXhCLEVBQTZCLEtBQTdCO0FBQ0g7QUFDSix5QkFqQkw7QUFrQkg7QUFDSjtBQUNKO0FBR0o7Ozs7OztBQUdMLElBQUlqQixJQUFKLEciLCJmaWxlIjoibWFpbi5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSBcIi4vYXBwL2NvbXBvbmVudHMvbWFpbi5qc1wiKTtcbiIsImNsYXNzIEFjY29yZGlvbiB7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgdGhpcy5hY2NvcmRpb24gPSAkKCdbZGF0YS1hY2NvcmRpb25dJyk7XG4gICAgICAgIHRoaXMuYWNjb3JkaW9uSXRlbSA9IHRoaXMuYWNjb3JkaW9uLmZpbmQoJ1tkYXRhLWFjY29yZGlvbi1pdGVtXScpO1xuICAgICAgICB0aGlzLmluaXRpYWxpemUoKTtcbiAgICB9XG5cbiAgICBpbml0aWFsaXplKCkge1xuICAgICAgICB0aGlzLmFjY29yZGlvbkl0ZW0uZWFjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHZhciBlbCA9ICQodGhpcyk7XG4gICAgICAgICAgICB2YXIgaGVhZGVyID0gZWwuZmluZCgnW2RhdGEtYWNjb3JkaW9uLWhlYWRlcl0nKTtcbiAgICAgICAgICAgIHZhciBib2R5ID0gZWwuZmluZCgnW2RhdGEtYWNjb3JkaW9uLWJvZHldJyk7XG5cbiAgICAgICAgICAgIGhlYWRlci5jbGljayhmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICBib2R5LnNsaWRlVG9nZ2xlKDMwMCk7XG4gICAgICAgICAgICAgICAgYm9keS50b2dnbGVDbGFzcygnYWNjb3JkaW9uX19ib2R5X29wZW4nKTtcbiAgICAgICAgICAgICAgICBoZWFkZXIudG9nZ2xlQ2xhc3MoJ2FjY29yZGlvbl9faGVhZGVyX29wZW4nKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG59XG5cbm5ldyBBY2NvcmRpb24oKTsiLCJjbGFzcyBBdXRvY29tcGxldGUge1xuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHRoaXMuYXV0b2NvbXBsZXRlID0gJCgnW2RhdGEtYXV0b2NvbXBsZXRlXScpO1xuICAgICAgICB0aGlzLmF1dG9jb21wbGV0ZUNpdHkgPSAkKCdbZGF0YS1hdXRvY29tcGxldGUtY2l0eV0nKTtcbiAgICAgICAgdGhpcy5pbml0aWFsaXplKCk7XG4gICAgfVxuXG4gICAgaW5pdGlhbGl6ZSgpIHtcbiAgICAgICAgaWYgKHRoaXMuYXV0b2NvbXBsZXRlLmxlbmd0aCkge1xuXG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5hdXRvY29tcGxldGVDaXR5Lmxlbmd0aCkge1xuICAgICAgICAgICAgbGV0IHNlYXJjaFJlc3VsdCA9IFtdO1xuXG4gICAgICAgICAgICB0aGlzLmF1dG9jb21wbGV0ZUNpdHkua2V5dXAoZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgIC8v0L/QviDQvNC10YDQtSDQstCy0L7QtNCwINGE0YDQsNC30YssINGB0L7QsdGL0YLQuNC1INCx0YPQtNC10YIg0YHRgNCw0LHQsNGC0YvQstCw0YLRjCDQstGB0Y/QutC40Lkg0YDQsNC3XG4gICAgICAgICAgICAgICAgbGV0IHNlYXJjaFF1ZXJ5ID0gJCh0aGlzKS52YWwoKTtcbiAgICAgICAgICAgICAgICAvL9C80LDRgdGB0LjQsiwg0LIg0LrQvtGC0L7RgNGL0Lkg0LHRg9C00LXQvCDQt9Cw0L/QuNGB0YvQstCw0YLRjCDRgNC10LfRg9C70YzRgtCw0YLRiyDQv9C+0LjRgdC60LBcbiAgICAgICAgICAgICAgICBzZWFyY2hSZXN1bHQgPSBbXTtcbiAgICAgICAgICAgICAgICAvL9C00LXQu9Cw0LXQvCDQt9Cw0L/RgNC+0YEg0Log0LPQtdC+0LrQvtC00LXRgNGDXG4gICAgICAgICAgICAgICAgJC5nZXRKU09OKCdodHRwOi8vZ2VvY29kZS1tYXBzLnlhbmRleC5ydS8xLngvP2Zvcm1hdD1qc29uJmdlb2NvZGU9JyArIHNlYXJjaFF1ZXJ5LCBmdW5jdGlvbiAoZGF0YSkge1xuICAgICAgICAgICAgICAgICAgLy/Qs9C10L7QutC+0LTQtdGAINCy0L7Qt9Cy0YDQsNGJ0LDQtdGCINC+0LHRitC10LrRgiwg0LrQvtGC0L7RgNGL0Lkg0YHQvtC00LXRgNC20LjRgiDQsiDRgdC10LHQtSDRgNC10LfRg9C70YzRgtCw0YLRiyDQv9C+0LjRgdC60LBcbiAgICAgICAgICAgICAgICAgIC8v0LTQu9GPINC60LDQttC00L7Qs9C+INGA0LXQt9GD0LvRjNGC0LDRgtCwINCy0L7Qt9Cy0YDQsNGJ0LDRjtGC0YHRjyDQs9C10L7Qs9GA0LDRhNC40YfQtdGB0LrQuNC1INC60L7QvtGA0LTQuNC90LDRgtGLINC4INC90LXQutC+0YLQvtGA0LDRjyDQtNC+0L/QvtC70L3QuNGC0LXQu9GM0L3QsNGPINC40L3RhNC+0YDQvNCw0YbQuNGPXG4gICAgICAgICAgICAgICAgICAvL9C+0YLQstC10YIg0LPQtdC+0LrQvtC00LXRgNCwINC70LXQs9C60L4g0L/QvtGB0LzQvtGC0YDQtdGC0Ywg0YEg0L/QvtC80L7RidGM0Y4gY29uc29sZS5sb2coKTtcbiAgICAgICAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZGF0YS5yZXNwb25zZS5HZW9PYmplY3RDb2xsZWN0aW9uLmZlYXR1cmVNZW1iZXIubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgICAgICAgLy/Qt9Cw0L/QuNGB0YvQstCw0LXQvCDQsiDQvNCw0YHRgdC40LIg0YDQtdC30YPQu9GM0YLQsNGC0YssINC60L7RgtC+0YDRi9C1INCy0L7Qt9Cy0YDQsNGJ0LDQtdGCINC90LDQvCDQs9C10L7QutC+0LTQtdGAXG4gICAgICAgICAgICAgICAgICAgIHNlYXJjaFJlc3VsdC5wdXNoKHtcbiAgICAgICAgICAgICAgICAgICAgICBsYWJlbDogZGF0YS5yZXNwb25zZS5HZW9PYmplY3RDb2xsZWN0aW9uLmZlYXR1cmVNZW1iZXJbaV0uR2VvT2JqZWN0LmRlc2NyaXB0aW9uICsgJyAtICcgKyBkYXRhLnJlc3BvbnNlLkdlb09iamVjdENvbGxlY3Rpb24uZmVhdHVyZU1lbWJlcltpXS5HZW9PYmplY3QubmFtZSxcbiAgICAgICAgICAgICAgICAgICAgICB2YWx1ZTogZGF0YS5yZXNwb25zZS5HZW9PYmplY3RDb2xsZWN0aW9uLmZlYXR1cmVNZW1iZXJbaV0uR2VvT2JqZWN0Lm5hbWUsXG4gICAgICAgICAgICAgICAgICAgICAgbG9uZ2xhdDogZGF0YS5yZXNwb25zZS5HZW9PYmplY3RDb2xsZWN0aW9uLmZlYXR1cmVNZW1iZXJbaV0uR2VvT2JqZWN0LlBvaW50LnBvcyB9KTtcbiAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coc2VhcmNoUmVzdWx0KTtcbiAgICAgICAgICAgICAgICAgIC8v0L/QvtC00LrQu9GO0YfQsNC10Lwg0Log0YLQtdC60YHRgtC+0LLQvtC80YMg0L/QvtC70Y4g0LLQuNC00LbQtdGCIGF1dG9jb21wbGV0ZVxuICAgICAgICAgICAgICAgICAgdGhpcy5hdXRvY29tcGxldGVDaXR5LmF1dG9jb21wbGV0ZSh7XG4gICAgICAgICAgICAgICAgICAgIC8v0LIg0LrQsNGH0LXRgdGC0LLQtSDQuNGB0YLQvtGH0L3QuNC60LAg0YDQtdC30YPQu9GM0YLQsNGC0L7QsiDRg9C60LDQt9GL0LLQsNC10Lwg0LzQsNGB0YHQuNCyIHNlYXJjaFJlc3VsdFxuICAgICAgICAgICAgICAgICAgICBzb3VyY2U6IHNlYXJjaFJlc3VsdCxcbiAgICAgICAgICAgICAgICAgICAgc2VsZWN0OiBmdW5jdGlvbiBzZWxlY3QoZXZlbnQsIHVpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgLy/RjdGC0L4g0YHQvtCx0YvRgtC40LUg0YHRgNCw0LHQsNGC0YvQstCw0LXRgiDQv9GA0Lgg0LLRi9Cx0L7RgNC1INC90YPQttC90L7Qs9C+INGA0LXQt9GD0LvRjNGC0LDRgtCwXG4gICAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2codWkuaXRlbSk7XG4gICAgICAgICAgICAgICAgICAgICAgbGV0IGxvbmdsYXQgPSB1aS5pdGVtLmxvbmdsYXQuc3BsaXQoXCIgXCIpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgbGV0IG15UGxhY2VtYXJrID0gbmV3IHltYXBzLlBsYWNlbWFyayhbbG9uZ2xhdFsxXSwgbG9uZ2xhdFswXV0sIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGJhbGxvb25Db250ZW50Qm9keTogdWkuaXRlbS5sYWJlbCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGhpbnRDb250ZW50OiB1aS5pdGVtLmxhYmVsXG4gICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgbWFwLmdlb09iamVjdHMuYWRkKG15UGxhY2VtYXJrKTtcbiAgICAgICAgICAgICAgICAgICAgICBtYXAuc2V0Q2VudGVyKFtsb25nbGF0WzFdLCBsb25nbGF0WzBdXSwgMTMpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgbG9jYXRpb25DaG9vc2VyKCQoJyNsb2NhdGlvbkNob29zZXInKSk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgICAgICAgICAkKCcudWktYXV0b2NvbXBsZXRlJykud2lkdGgodGhpcy5hdXRvY29tcGxldGVDaXR5LndpZHRoKCkpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICQuZXh0ZW5kKCQudWkuYXV0b2NvbXBsZXRlLCB7XG4gICAgICAgICAgICAgICAgZXNjYXBlUmVnZXg6IGZ1bmN0aW9uIGVzY2FwZVJlZ2V4KHZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICByZXR1cm4gdmFsdWUucmVwbGFjZSgvW1xcLVxcW1xcXXt9KCkqKz8uLFxcXFxcXF4kfCNcXHNdL2csIFwiXFxcXCQmXCIpO1xuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgZmlsdGVyOiBmdW5jdGlvbiBmaWx0ZXIoYXJyYXksIHRlcm0pIHtcbiAgICAgICAgICAgICAgICAgIGxldCBtYXRjaGVyID0gbmV3IFJlZ0V4cCgkLnVpLmF1dG9jb21wbGV0ZS5lc2NhcGVSZWdleCh0ZXJtKSwgXCJpXCIpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuICQuZ3JlcChhcnJheSwgZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBtYXRjaGVyLnRlc3QodmFsdWUubGFiZWwgfHwgdmFsdWUudmFsdWUgfHwgdmFsdWUpO1xuICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICB9XG59XG5cbm5ldyBBdXRvY29tcGxldGUoKTtcbiIsIid1c2Ugc3RyaWN0JztcblxuLy8g0YHRgtC40LvQuNC30LDRhtC40Y8g0Y3Qu9C10LzQtdC90YLQvtCyINGE0L7RgNC8XG4kKCdpbnB1dDpub3QoLmpzLXN3aXRjaCksIHNlbGVjdCcpLnN0eWxlcigpO1xuXG4vLyDQvNCw0YHQutCwINCyINC40L3Qv9GD0YLQsNGFXG4kKCdbZGF0YS1kYXRlXScpLm1hc2soXCI5OS85OS85OTk5XCIpO1xuJCgnW2RhdGEtcGhvbmVdJykubWFzayhcIig5OTkpIDk5OS05OTk5XCIpO1xuJCgnW2RhdGEtdGluXScpLm1hc2soXCI5OS05OTk5OTk5XCIpO1xuJCgnW2RhdGEtc3NuXScpLm1hc2soXCI5OTktOTktOTk5OVwiKTtcblxuJCgnW2RhdGEtZGF0ZS1jb21wbGV0ZWRdJykubWFzayhcIjk5Lzk5Lzk5OTlcIiwge1xuICAgIHBsYWNlaG9sZGVyOiBcIiBcIixcbiAgICBjb21wbGV0ZWQ6IGZ1bmN0aW9uKCkge1xuICAgICAgICBhbGVydChcIllvdSB0eXBlZCB0aGUgZm9sbG93aW5nOiBcIiArICQodGhpcykudmFsKCkpO1xuICAgIH0sXG4gICAgYXV0b2NsZWFyOiBmYWxzZVxufSk7XG5cbiQubWFzay5kZWZpbml0aW9uc1snfiddID0gJ1srLV0nO1xuJCgnW2RhdGEtcGhvbmUtZGVmaW5pdGlvbnNdJykubWFzayhcIn45Ljk5IH45Ljk5IDk5OVwiKTtcblxuLy8g0JLQsNC70LjQtNCw0YbQuNGPINGE0L7RgNC8XG4kKCdbZGF0YS12YWxpZGF0ZV0nKS52YWxpZGF0ZSh7XG4gICAgZXJyb3JDbGFzczogXCJpbnZhbGlkXCIsXG4gICAgdmFsaWRDbGFzczogXCJzdWNjZXNzXCIsXG4gICAgcnVsZXM6IHtcbiAgICAgICAgbmFtZTogXCJyZXF1aXJlZFwiLFxuICAgICAgICBlbWFpbDoge1xuICAgICAgICAgICAgcmVxdWlyZWQ6IHRydWUsXG4gICAgICAgICAgICBlbWFpbDogdHJ1ZVxuICAgICAgICB9LFxuICAgICAgICBjb25maXJtOiB7XG4gICAgICAgICAgICBlcXVhbFRvOiBcIiNwYXNzd29yZFwiXG4gICAgICAgIH1cbiAgICB9LFxuICAgIG1lc3NhZ2VzOiB7XG4gICAgICAgIG5hbWU6IFwiUGxlYXNlIHNwZWNpZnkgeW91ciBuYW1lXCIsXG4gICAgICAgIGVtYWlsOiB7XG4gICAgICAgICAgICByZXF1aXJlZDogXCJXZSBuZWVkIHlvdXIgZW1haWwgYWRkcmVzcyB0byBjb250YWN0IHlvdVwiLFxuICAgICAgICAgICAgZW1haWw6IFwiWW91ciBlbWFpbCBhZGRyZXNzIG11c3QgYmUgaW4gdGhlIGZvcm1hdCBvZiBuYW1lQGRvbWFpbi5jb21cIlxuICAgICAgICB9XG4gICAgfVxufSk7IiwiY2xhc3MgQ291bnRlciB7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgdGhpcy5jb3VudGVyID0gJCgnW2RhdGEtY291bnRlcl0nKTtcbiAgICAgICAgdGhpcy5pbml0aWFsaXplKCk7XG4gICAgfVxuXG4gICAgaW5pdGlhbGl6ZSgpIHtcblxuICAgICAgICB0aGlzLmNvdW50ZXIuZWFjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHZhciBjb3VudGVyID0gJCh0aGlzKTtcbiAgICAgICAgICAgIHZhciBpbnB1dCA9IGNvdW50ZXIuZmluZChcIltkYXRhLWNvdW50ZXItaW5wdXRdXCIpO1xuICAgICAgICAgICAgdmFyIG1pbnVzID0gY291bnRlci5maW5kKFwiW2RhdGEtY291bnRlci1taW51c11cIik7XG4gICAgICAgICAgICB2YXIgcGx1cyA9IGNvdW50ZXIuZmluZChcIltkYXRhLWNvdW50ZXItcGx1c11cIik7XG5cbiAgICAgICAgICAgIHZhciBtaW4gPSBwYXJzZUludChpbnB1dC5hdHRyKCdtaW4nKSk7XG4gICAgICAgICAgICB2YXIgbWF4ID0gcGFyc2VJbnQoaW5wdXQuYXR0cignbWF4JykpO1xuXG4gICAgICAgICAgICBwbHVzLmNsaWNrKGZ1bmN0aW9uIGFkZCgpIHtcbiAgICAgICAgICAgICAgICB2YXIgJGlucHV0ID0gaW5wdXQ7XG4gICAgICAgICAgICAgICAgdmFyIGEgPSAkaW5wdXQudmFsKCk7XG5cbiAgICAgICAgICAgICAgICBpZiAoYSA8IG1heCkge1xuICAgICAgICAgICAgICAgICAgICBhKys7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgbWludXMuYXR0cihcImRpc2FibGVkXCIsICFhKTtcbiAgICAgICAgICAgICAgICAkaW5wdXQudmFsKGEpO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIG1pbnVzLmF0dHIoXCJkaXNhYmxlZFwiLCAhaW5wdXQpO1xuXG4gICAgICAgICAgICBtaW51cy5jbGljayhmdW5jdGlvbiBtaW51c0J1dHRvbigpIHtcbiAgICAgICAgICAgICAgICB2YXIgJGlucHV0ID0gaW5wdXQ7XG4gICAgICAgICAgICAgICAgdmFyIGIgPSAkaW5wdXQudmFsKCk7XG4gICAgICAgICAgICAgICAgaWYgKGIgPiBtaW4pIHtcbiAgICAgICAgICAgICAgICAgICAgYi0tO1xuICAgICAgICAgICAgICAgICAgICAkaW5wdXQudmFsKGIpO1xuICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIG1pbnVzLmF0dHIoXCJkaXNhYmxlZFwiLCB0cnVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgaW5wdXQub24oJ2NoYW5nZSBrZXl1cCBmb2N1cycsIGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIHZhciByZW1vdmVMZXR0ZXJzID0gJCh0aGlzKS52YWwoKS5yZXBsYWNlKC9bXjAtOV0vZywgJycpO1xuICAgICAgICAgICAgICAgICQodGhpcykudmFsKHJlbW92ZUxldHRlcnMpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cblxubmV3IENvdW50ZXIoKTtcbiIsIiQoZnVuY3Rpb24oKSB7XG4gICAgJCgnI2RhdGVfcmFuZ2UnKS5kYXRlcGlja2VyKHtcbiAgICAgICAgcmFuZ2U6ICdwZXJpb2QnLCAvLyDRgNC10LbQuNC8IC0g0LLRi9Cx0L7RgCDQv9C10YDQuNC+0LTQsFxuICAgICAgICBudW1iZXJPZk1vbnRoczogMSxcbiAgICAgICAgY2hhbmdlTW9udGg6IHRydWUsXG4gICAgICAgIGNoYW5nZVllYXI6IHRydWUsXG4gICAgICAgIG9uU2VsZWN0OiBmdW5jdGlvbihkYXRlVGV4dCwgaW5zdCwgZXh0ZW5zaW9uUmFuZ2UpIHtcbiAgICAgICAgICAgIC8vIGV4dGVuc2lvblJhbmdlIC0g0L7QsdGK0LXQutGCINGA0LDRgdGI0LjRgNC10L3QuNGPXG4gICAgICAgICAgICAkKCdbbmFtZT1zdGFydERhdGVdJykudmFsKGV4dGVuc2lvblJhbmdlLnN0YXJ0RGF0ZVRleHQpO1xuICAgICAgICAgICAgJCgnW25hbWU9ZW5kRGF0ZV0nKS52YWwoZXh0ZW5zaW9uUmFuZ2UuZW5kRGF0ZVRleHQpO1xuICAgICAgICB9XG4gICAgfSk7XG5cbiAgICAkKCdbZGF0YS1yYW5nZS1pY29uXScpLmNsaWNrKGZ1bmN0aW9uKCkge1xuICAgICAgICB2YXIgZWwgPSAkKHRoaXMpO1xuICAgICAgICB2YXIgcGFyZW50ID0gZWwuY2xvc2VzdCgnW2RhdGEtcmFuZ2UtY2FsZW5kYXJdJyk7XG5cbiAgICAgICAgcGFyZW50LnRvZ2dsZUNsYXNzKCdvcGVuJyk7XG4gICAgfSk7XG5cbiAgICAkKCdbZGF0YS1yYW5nZV0nKS5kYXRlcGlja2VyKCdzZXREYXRlJywgWycrNGQnLCAnKzhkJ10pO1xuXG4gICAgLy8g0L7QsdGK0LXQutGCINGA0LDRgdGI0LjRgNC10L3QuNGPICjRhdGA0LDQvdC40YIg0YHQvtGB0YLQvtGP0L3QuNC1INC60LDQu9C10L3QtNCw0YDRjylcbiAgICB2YXIgZXh0ZW5zaW9uUmFuZ2UgPSAkKCcjZGF0ZV9yYW5nZScpLmRhdGVwaWNrZXIoJ3dpZGdldCcpLmRhdGEoJ2RhdGVwaWNrZXJFeHRlbnNpb25SYW5nZScpO1xuICAgIGlmIChleHRlbnNpb25SYW5nZS5zdGFydERhdGVUZXh0KSAkKCdbbmFtZT1zdGFydERhdGVdJykudmFsKGV4dGVuc2lvblJhbmdlLnN0YXJ0RGF0ZVRleHQpO1xuICAgIGlmIChleHRlbnNpb25SYW5nZS5lbmREYXRlVGV4dCkgJCgnW25hbWU9ZW5kRGF0ZV0nKS52YWwoZXh0ZW5zaW9uUmFuZ2UuZW5kRGF0ZVRleHQpO1xuXG59KTtcblxuJChkb2N1bWVudCkubW91c2V1cChmdW5jdGlvbihlKSB7XG4gICAgdmFyIGRpdiA9ICQoXCJbZGF0YS1yYW5nZS1jYWxlbmRhcl1cIik7XG4gICAgaWYgKCFkaXYuaXMoZS50YXJnZXQpICYmIGRpdi5oYXMoZS50YXJnZXQpLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBkaXYucmVtb3ZlQ2xhc3MoJ29wZW4nKTtcbiAgICB9XG59KTsiLCJjbGFzcyBIYW1idXJnZXIge1xuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHRoaXMuaGFtYnVyZ2VyID0gJCgnW2RhdGEtaGFtYnVyZ2VyXScpO1xuICAgICAgICB0aGlzLmluaXRpYWxpemUoKTtcbiAgICB9XG5cbiAgICBpbml0aWFsaXplKCkge1xuICAgICAgICB0aGlzLmhhbWJ1cmdlci5jbGljayhmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICQodGhpcykuYWRkQ2xhc3MoJ29wZW4nKTtcbiAgICAgICAgICAgICQoJ1tkYXRhLW1lbnUtbW9iaWxlXScpLmFkZENsYXNzKCdvcGVuJyk7XG4gICAgICAgICAgICAkKCcubWVudS1tb2JpbGVfX2JnJykuYWRkQ2xhc3MoJ29wZW4nKTtcblxuICAgICAgICB9KTtcbiAgICB9XG59XG5cbiQoJ1tkYXRhLWNsb3NlXScpLmNsaWNrKGZ1bmN0aW9uKCkge1xuICAgICQoJ1tkYXRhLW1lbnUtbW9iaWxlXScpLnJlbW92ZUNsYXNzKCdvcGVuJyk7XG4gICAgJCgnLm1lbnUtbW9iaWxlX19iZycpLnJlbW92ZUNsYXNzKCdvcGVuJyk7XG4gICAgJCgnW2RhdGEtaGFtYnVyZ2VyXScpLnJlbW92ZUNsYXNzKCdvcGVuJyk7XG59KTtcblxubmV3IEhhbWJ1cmdlcigpOyIsImNsYXNzIEhlYWRlciB7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgdGhpcy5oZWFkZXIgPSAkKCdbZGF0YS1oZWFkZXItc2Nyb2xsXScpO1xuICAgICAgICB0aGlzLmhlYWRlckRvd24gPSAkKCdbZGF0YS1oZWFkZXItc2Nyb2xsLWRvd25dJyk7XG4gICAgICAgIHRoaXMuaW5pdGlhbGl6ZSgpO1xuICAgIH1cblxuICAgIGluaXRpYWxpemUoKSB7XG5cbiAgICAgICAgdmFyIGhlYWRlciA9IHRoaXMuaGVhZGVyO1xuICAgICAgICB2YXIgaGVhZGVyRG93biA9IHRoaXMuaGVhZGVyRG93bjtcbiAgICAgICAgdmFyIHRlbXBTY3JvbGxUb3AsIGN1cnJlbnRTY3JvbGxUb3AsIHRlbXBTY3JvbGxUb3BEb3duID0gMDtcblxuICAgICAgICAvLyDQntCx0YvRh9C90YvQuSDRgdC60YDQvtC70LssINGI0LDQv9C60LAg0YTQuNC60YHQuNGA0YPQtdGC0YHRjyDQvdC40LbQtSDQstGL0YHQvtGC0YsgdmhcbiAgICAgICAgZnVuY3Rpb24gc2Nyb2xsKCkge1xuICAgICAgICAgICAgdmFyIHZoID0gJCh3aW5kb3cpLmhlaWdodCgpO1xuICAgICAgICAgICAgY3VycmVudFNjcm9sbFRvcCA9ICQod2luZG93KS5zY3JvbGxUb3AoKTtcblxuICAgICAgICAgICAgdmFyIHZoID0gMDtcblxuICAgICAgICAgICAgaWYgKGN1cnJlbnRTY3JvbGxUb3AgPiB2aCkge1xuICAgICAgICAgICAgICAgIGhlYWRlci5hZGRDbGFzcygnZml4ZWQnKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgaGVhZGVyLnJlbW92ZUNsYXNzKCdmaXhlZCcpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8g0KjQsNC/0LrQsCDRhNC40LrRgdC+0YDQvtCy0LDQvdC90LAg0YLQvtC70YzQutC+INC/0YDQuCDRgdC60YDQvtC70LvQtSDQstC90LjQt1xuICAgICAgICBmdW5jdGlvbiBzY3JvbGxEb3duKCkge1xuICAgICAgICAgICAgdmFyIHZoID0gJCh3aW5kb3cpLmhlaWdodCgpO1xuICAgICAgICAgICAgY3VycmVudFNjcm9sbFRvcCA9ICQod2luZG93KS5zY3JvbGxUb3AoKTtcblxuICAgICAgICAgICAgaWYgKHRlbXBTY3JvbGxUb3AgPCBjdXJyZW50U2Nyb2xsVG9wICkge1xuICAgICAgICAgICAgICAgIC8vc2Nyb2xsaW5nIGRvd25cbiAgICAgICAgICAgICAgICBpZiAoY3VycmVudFNjcm9sbFRvcCA+IHZoKSB7XG4gICAgICAgICAgICAgICAgICAgIGhlYWRlckRvd24uYWRkQ2xhc3MoJ2ZpeGVkJyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAvL3Njcm9sbGluZyB1cFxuICAgICAgICAgICAgICAgIGhlYWRlckRvd24ucmVtb3ZlQ2xhc3MoJ2ZpeGVkJyk7XG4gICAgICAgICAgICAgICAgdGVtcFNjcm9sbFRvcERvd24gPSB0ZW1wU2Nyb2xsVG9wO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB0ZW1wU2Nyb2xsVG9wID0gY3VycmVudFNjcm9sbFRvcDtcbiAgICAgICAgfVxuXG4gICAgICAgICQod2luZG93KS5zY3JvbGwoZnVuY3Rpb24gKCkge1xuXG4gICAgICAgICAgICBpZiAoaGVhZGVyLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgIHNjcm9sbCgpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoaGVhZGVyRG93bi5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICBzY3JvbGxEb3duKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIG5ldyBIZWFkZXIoKTtcbiIsIi8qIGpRdWVyeSB1aS1kYXRlcGlja2VyIGV4dGVuc2lvbiAqL1xuXG4vKipcbiAqXG4gKiBodHRwczovL2dpc3QuZ2l0aHViLmNvbS9BcnRlbWVleS84YmFjZDM3OTY0YTgwNjlhMmVlZWU4YzliMGJkMmU0NC9cbiAqXG4gKiBWZXJzaW9uOiAxLjAgKDE1LjA2LjIwMTYpXG4gKiBSZXF1aXJlczogalF1ZXJ5IHYxLjgrXG4gKiBSZXF1aXJlczogalF1ZXJ5LVVJIHYxLjEwK1xuICpcbiAqIENvcHlyaWdodCAoYykgMjAxNiBBcnRlbWVleVxuICogVW5kZXIgTUlUIGFuZCBHUEwgbGljZW5zZXM6XG4gKiAgaHR0cDovL3d3dy5vcGVuc291cmNlLm9yZy9saWNlbnNlcy9taXQtbGljZW5zZS5waHBcbiAqICBodHRwOi8vd3d3LmdudS5vcmcvbGljZW5zZXMvZ3BsLmh0bWxcbiAqXG4gKiBzYW1wbGU6XG4gKiAkKCcuZGF0ZXBpY2tlcicpLmRhdGVwaWNrZXIoe1xuXHRcdHJhbmdlOidwZXJpb2QnLCAvLyAncGVyaW9kJyBvciAnbXVsdGlwbGUnXG5cdFx0b25TZWxlY3Q6ZnVuY3Rpb24oZGF0ZVRleHQsIGluc3QsIGV4dGVuc2lvblJhbmdlKXtcblx0XHRcdC8vIHJhbmdlIC0gbmV3IGFyZ3VtZW50IVxuXHRcdFx0c3dpdGNoKGluc3Quc2V0dGluZ3MucmFuZ2Upe1xuXHRcdFx0XHRjYXNlICdwZXJpb2QnOlxuXHRcdFx0XHRcdGNvbnNvbGUubG9nKGV4dGVuc2lvblJhbmdlLnN0YXJ0RGF0ZVRleHQpO1xuXHRcdFx0XHRcdGNvbnNvbGUubG9nKGV4dGVuc2lvblJhbmdlLmVuZERhdGVUZXh0KTtcblx0XHRcdFx0XHRjb25zb2xlLmxvZyhleHRlbnNpb25SYW5nZS5zdGFydERhdGUpO1xuXHRcdFx0XHRcdGNvbnNvbGUubG9nKGV4dGVuc2lvblJhbmdlLmVuZERhdGUpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdtdWx0aXBsZSc6XG5cdFx0XHRcdFx0Y29uc29sZS5sb2coZXh0ZW5zaW9uUmFuZ2UuZGF0ZXMpOyAvLyBvYmplY3QsIHdpZHRoIFVUQy1USU1FIGtleXNcblx0XHRcdFx0XHRjb25zb2xlLmxvZyhleHRlbnNpb25SYW5nZS5kYXRlc1RleHQpOyAvLyBvYmplY3QsIHdpZHRoIFVUQy1USU1FIGtleXNcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdH1cblx0XHR9XG5cdH0pO1xuICpcbiAqIGV4dGVuc2lvbiBzdHlsZXM6XG4gKiAuc2VsZWN0ZWRcbiAqIC5zZWxlY3RlZC1zdGFydFxuICogLnNlbGVjdGVkLWVuZFxuICogLmZpcnN0LW9mLW1vbnRoXG4gKiAubGFzdC1vZi1tb250aFxuICpcbiAqL1xuIFxuICQuZGF0ZXBpY2tlci5fZ2V0X29yaWdpbmFsPSQuZGF0ZXBpY2tlci5fZ2V0LCQuZGF0ZXBpY2tlci5fZ2V0PWZ1bmN0aW9uKHQsZSl7dmFyIGk9JC5kYXRlcGlja2VyLl9nZXRfb3JpZ2luYWwodCxlKSxhPXQuc2V0dGluZ3MucmFuZ2U7aWYoIWEpcmV0dXJuIGk7dmFyIHM9dGhpcztzd2l0Y2goYSl7Y2FzZVwicGVyaW9kXCI6Y2FzZVwibXVsdGlwbGVcIjp2YXIgbj0kKHRoaXMuZHBEaXYpLmRhdGEoXCJkYXRlcGlja2VyRXh0ZW5zaW9uUmFuZ2VcIik7c3dpdGNoKG58fChuPW5ldyBfZGF0ZXBpY2tlckV4dGVuc2lvbiwkKHRoaXMuZHBEaXYpLmRhdGEoXCJkYXRlcGlja2VyRXh0ZW5zaW9uUmFuZ2VcIixuKSksbi5yYW5nZT1hLG4ucmFuZ2VfbXVsdGlwbGVfbWF4PXQuc2V0dGluZ3MucmFuZ2VfbXVsdGlwbGVfbWF4fHwwLGUpe2Nhc2VcIm9uU2VsZWN0XCI6dmFyIHI9aTtyfHwocj1mdW5jdGlvbigpe30pLGk9ZnVuY3Rpb24odCxlKXtuLm9uU2VsZWN0KHQsZSkscih0LGUsbikscy5fZGF0ZXBpY2tlclNob3dpbmc9ITEsc2V0VGltZW91dChmdW5jdGlvbigpe3MuX3VwZGF0ZURhdGVwaWNrZXIoZSkscy5fZGF0ZXBpY2tlclNob3dpbmc9ITB9KSxuLnNldENsYXNzQWN0aXZlKGUpfTticmVhaztjYXNlXCJiZWZvcmVTaG93RGF5XCI6dmFyIHI9aTtyfHwocj1mdW5jdGlvbigpe3JldHVyblshMCxcIlwiXX0pLGk9ZnVuY3Rpb24odCl7dmFyIGU9cih0KTtyZXR1cm4gZT1uLmZpbGxEYXkodCxlKX07YnJlYWs7Y2FzZVwiYmVmb3JlU2hvd1wiOnZhciByPWk7cnx8KHI9ZnVuY3Rpb24oKXt9KSxpPWZ1bmN0aW9uKHQsZSl7cih0LGUpLG4uc2V0Q2xhc3NBY3RpdmUoZSl9O2JyZWFrO2Nhc2VcIm9uQ2hhbmdlTW9udGhZZWFyXCI6dmFyIHI9aTtyfHwocj1mdW5jdGlvbigpe30pLGk9ZnVuY3Rpb24odCxlLGkpe3IodCxlLGkpLG4uc2V0Q2xhc3NBY3RpdmUoaSl9fX1yZXR1cm4gaX0sJC5kYXRlcGlja2VyLl9zZXREYXRlX29yaWdpbmFsPSQuZGF0ZXBpY2tlci5fc2V0RGF0ZSwkLmRhdGVwaWNrZXIuX3NldERhdGU9ZnVuY3Rpb24odCxlLGkpe3ZhciBhPXQuc2V0dGluZ3MucmFuZ2U7aWYoIWEpcmV0dXJuICQuZGF0ZXBpY2tlci5fc2V0RGF0ZV9vcmlnaW5hbCh0LGUsaSk7dmFyIHM9dGhpcy5kcERpdi5kYXRhKFwiZGF0ZXBpY2tlckV4dGVuc2lvblJhbmdlXCIpO2lmKCFzKXJldHVybiAkLmRhdGVwaWNrZXIuX3NldERhdGVfb3JpZ2luYWwodCxlLGkpO3N3aXRjaChhKXtjYXNlXCJwZXJpb2RcIjooXCJvYmplY3RcIiE9dHlwZW9mIGV8fHZvaWQgMD09ZS5sZW5ndGgpJiYoZT1bZSxlXSkscy5zdGVwPTAsJC5kYXRlcGlja2VyLl9zZXREYXRlX29yaWdpbmFsKHQsZVswXSxpKSxzLnN0YXJ0RGF0ZT10aGlzLl9nZXREYXRlKHQpLHMuc3RhcnREYXRlVGV4dD10aGlzLl9mb3JtYXREYXRlKHQpLCQuZGF0ZXBpY2tlci5fc2V0RGF0ZV9vcmlnaW5hbCh0LGVbMV0saSkscy5lbmREYXRlPXRoaXMuX2dldERhdGUodCkscy5lbmREYXRlVGV4dD10aGlzLl9mb3JtYXREYXRlKHQpLHMuc2V0Q2xhc3NBY3RpdmUodCk7YnJlYWs7Y2FzZVwibXVsdGlwbGVcIjooXCJvYmplY3RcIiE9dHlwZW9mIGV8fHZvaWQgMD09ZS5sZW5ndGgpJiYoZT1bZV0pLHMuZGF0ZXM9W10scy5kYXRlc1RleHQ9W107dmFyIG49dGhpczskLm1hcChlLGZ1bmN0aW9uKGUpeyQuZGF0ZXBpY2tlci5fc2V0RGF0ZV9vcmlnaW5hbCh0LGUsaSkscy5kYXRlcy5wdXNoKG4uX2dldERhdGUodCkpLHMuZGF0ZXNUZXh0LnB1c2gobi5fZm9ybWF0RGF0ZSh0KSl9KSxzLnNldENsYXNzQWN0aXZlKHQpfX07dmFyIF9kYXRlcGlja2VyRXh0ZW5zaW9uPWZ1bmN0aW9uKCl7dGhpcy5yYW5nZT0hMSx0aGlzLnJhbmdlX211bHRpcGxlX21heD0wLHRoaXMuc3RlcD0wLHRoaXMuZGF0ZXM9W10sdGhpcy5kYXRlc1RleHQ9W10sdGhpcy5zdGFydERhdGU9bnVsbCx0aGlzLmVuZERhdGU9bnVsbCx0aGlzLnN0YXJ0RGF0ZVRleHQ9XCJcIix0aGlzLmVuZERhdGVUZXh0PVwiXCIsdGhpcy5vblNlbGVjdD1mdW5jdGlvbih0LGUpe3N3aXRjaCh0aGlzLnJhbmdlKXtjYXNlXCJwZXJpb2RcIjpyZXR1cm4gdGhpcy5vblNlbGVjdFBlcmlvZCh0LGUpO2Nhc2VcIm11bHRpcGxlXCI6cmV0dXJuIHRoaXMub25TZWxlY3RNdWx0aXBsZSh0LGUpfX0sdGhpcy5vblNlbGVjdFBlcmlvZD1mdW5jdGlvbih0LGUpe3RoaXMuc3RlcCsrLHRoaXMuc3RlcCU9Mix0aGlzLnN0ZXA/KHRoaXMuc3RhcnREYXRlPXRoaXMuZ2V0U2VsZWN0ZWREYXRlKGUpLHRoaXMuZW5kRGF0ZT10aGlzLnN0YXJ0RGF0ZSx0aGlzLnN0YXJ0RGF0ZVRleHQ9dCx0aGlzLmVuZERhdGVUZXh0PXRoaXMuc3RhcnREYXRlVGV4dCk6KHRoaXMuZW5kRGF0ZT10aGlzLmdldFNlbGVjdGVkRGF0ZShlKSx0aGlzLmVuZERhdGVUZXh0PXQsdGhpcy5zdGFydERhdGUuZ2V0VGltZSgpPnRoaXMuZW5kRGF0ZS5nZXRUaW1lKCkmJih0aGlzLmVuZERhdGU9dGhpcy5zdGFydERhdGUsdGhpcy5zdGFydERhdGU9dGhpcy5nZXRTZWxlY3RlZERhdGUoZSksdGhpcy5lbmREYXRlVGV4dD10aGlzLnN0YXJ0RGF0ZVRleHQsdGhpcy5zdGFydERhdGVUZXh0PXQpKX0sdGhpcy5vblNlbGVjdE11bHRpcGxlPWZ1bmN0aW9uKHQsZSl7dmFyIGk9dGhpcy5nZXRTZWxlY3RlZERhdGUoZSksYT0tMTskLm1hcCh0aGlzLmRhdGVzLGZ1bmN0aW9uKHQsZSl7dC5nZXRUaW1lKCk9PWkuZ2V0VGltZSgpJiYoYT1lKX0pO3ZhciBzPSQuaW5BcnJheSh0LHRoaXMuZGF0ZXNUZXh0KTstMSE9YT90aGlzLmRhdGVzLnNwbGljZShhLDEpOnRoaXMuZGF0ZXMucHVzaChpKSwtMSE9cz90aGlzLmRhdGVzVGV4dC5zcGxpY2UocywxKTp0aGlzLmRhdGVzVGV4dC5wdXNoKHQpLHRoaXMucmFuZ2VfbXVsdGlwbGVfbWF4JiZ0aGlzLmRhdGVzLmxlbmd0aD50aGlzLnJhbmdlX211bHRpcGxlX21heCYmKHRoaXMuZGF0ZXMuc3BsaWNlKDAsMSksdGhpcy5kYXRlc1RleHQuc3BsaWNlKDAsMSkpfSx0aGlzLmZpbGxEYXk9ZnVuY3Rpb24odCxlKXt2YXIgaT1lWzFdO3N3aXRjaCgxPT10LmdldERhdGUoKSYmKGkrPVwiIGZpcnN0LW9mLW1vbnRoXCIpLHQuZ2V0RGF0ZSgpPT1uZXcgRGF0ZSh0LmdldEZ1bGxZZWFyKCksdC5nZXRNb250aCgpKzEsMCkuZ2V0RGF0ZSgpJiYoaSs9XCIgbGFzdC1vZi1tb250aFwiKSxlWzFdPWkudHJpbSgpLHRoaXMucmFuZ2Upe2Nhc2VcInBlcmlvZFwiOnJldHVybiB0aGlzLmZpbGxEYXlQZXJpb2QodCxlKTtjYXNlXCJtdWx0aXBsZVwiOnJldHVybiB0aGlzLmZpbGxEYXlNdWx0aXBsZSh0LGUpfX0sdGhpcy5maWxsRGF5UGVyaW9kPWZ1bmN0aW9uKHQsZSl7aWYoIXRoaXMuc3RhcnREYXRlfHwhdGhpcy5lbmREYXRlKXJldHVybiBlO3ZhciBpPWVbMV07cmV0dXJuIHQ+PXRoaXMuc3RhcnREYXRlJiZ0PD10aGlzLmVuZERhdGUmJihpKz1cIiBzZWxlY3RlZFwiKSx0LmdldFRpbWUoKT09dGhpcy5zdGFydERhdGUuZ2V0VGltZSgpJiYoaSs9XCIgc2VsZWN0ZWQtc3RhcnRcIiksdC5nZXRUaW1lKCk9PXRoaXMuZW5kRGF0ZS5nZXRUaW1lKCkmJihpKz1cIiBzZWxlY3RlZC1lbmRcIiksZVsxXT1pLnRyaW0oKSxlfSx0aGlzLmZpbGxEYXlNdWx0aXBsZT1mdW5jdGlvbih0LGUpe3ZhciBpPWVbMV0sYT0hMTtyZXR1cm4gJC5tYXAodGhpcy5kYXRlcyxmdW5jdGlvbihlKXtlLmdldFRpbWUoKT09dC5nZXRUaW1lKCkmJihhPSEwKX0pLGEmJihpKz1cIiBzZWxlY3RlZCBzZWxlY3RlZC1zdGFydCBzZWxlY3RlZC1lbmRcIiksZVsxXT1pLnRyaW0oKSxlfSx0aGlzLmdldFNlbGVjdGVkRGF0ZT1mdW5jdGlvbih0KXtyZXR1cm4gbmV3IERhdGUodC5zZWxlY3RlZFllYXIsdC5zZWxlY3RlZE1vbnRoLHQuc2VsZWN0ZWREYXkpfSx0aGlzLnNldENsYXNzQWN0aXZlPWZ1bmN0aW9uKHQpe3ZhciBlPXRoaXM7c2V0VGltZW91dChmdW5jdGlvbigpeyQoXCJ0ZC5zZWxlY3RlZCA+ICpcIix0LmRwRGl2KS5hZGRDbGFzcyhcInVpLXN0YXRlLWFjdGl2ZVwiKSxcIm11bHRpcGxlXCI9PWUucmFuZ2UmJiQoXCJ0ZDpub3QoLnNlbGVjdGVkKVwiLHQuZHBEaXYpLnJlbW92ZUNsYXNzKFwidWktZGF0ZXBpY2tlci1jdXJyZW50LWRheVwiKS5jaGlsZHJlbigpLnJlbW92ZUNsYXNzKFwidWktc3RhdGUtYWN0aXZlXCIpfSl9fTsiLCIndXNlIHN0cmljdCc7XG5cbmltcG9ydCAnLi9jb25maWcvYmFzZS5qcyc7XG5cbmltcG9ydCAnLi9hY2NvcmRpb24vYWNjb3JkaW9uJztcbmltcG9ydCAnLi9hdXRvY29tcGxldGUvYXV0b2NvbXBsZXRlJztcbmltcG9ydCAnLi9oYW1idXJnZXIvaGFtYnVyZ2VyJztcbmltcG9ydCAnLi9oZWFkZXIvaGVhZGVyJztcbmltcG9ydCAnLi9tYXAvbWFwJztcbmltcG9ydCAnLi9tZW51L21lbnUnO1xuaW1wb3J0ICcuL2RhdGVwaWNrZXIvZGF0ZXBpY2tlcic7XG5pbXBvcnQgJy4vcGFnaW5hdGlvbi9wYWdpbmF0aW9uJztcbmltcG9ydCAnLi90YWJzL3RhYnMnO1xuaW1wb3J0ICcuL2NvdW50ZXIvY291bnRlcic7XG5pbXBvcnQgJy4vcG9wdXAvcG9wdXAnO1xuaW1wb3J0ICcuL3NsaWRlci9zbGlkZXInO1xuaW1wb3J0ICcuL2xpYnMvanF1ZXJ5LmRhdGVwaWNrZXIuZXh0ZW5zaW9uLnJhbmdlLm1pbic7IiwiY2xhc3MgTWFwIHtcblxuICAgIGNvbnN0cnVjdG9yKCkge1xuICAgICAgICB0aGlzLm1hcCA9ICQoJ1tkYXRhLW1hcF0nKTtcbiAgICAgICAgdGhpcy5pbml0aWFsaXplKCk7XG4gICAgfVxuXG4gICAgaW5pdGlhbGl6ZSgpIHtcbiAgICAgICAgaWYgKHRoaXMubWFwLmxlbmd0aCkge1xuXG4gICAgICAgIH1cbiAgICB9XG59XG5cbm5ldyBNYXAoKTtcbiIsImNsYXNzIE1lbnUge1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgICAgdGhpcy5zY3JvbGx0byA9ICQoJ1tkYXRhLXNjcm9sbC10b10nKTtcbiAgICAgIHRoaXMuc2Nyb2xsdG9TaW5nbGUgPSAkKCdbZGF0YS1zY3JvbGwtdG8tc2luZ2xlXScpO1xuICAgICAgdGhpcy5pbml0aWFsaXplKCk7XG4gIH1cblxuICBpbml0aWFsaXplKCkge1xuXG4gICAgLy8g0JXRgdC70Lgg0YHRg9GJ0LXRgdGC0LLRg9C10YIg0LzQtdC90Y4g0YHQviDRgdGB0YvQu9C60LDQvNC4INGP0LrQvtGA0Y/QvNC4XG4gICAgaWYgKHRoaXMuc2Nyb2xsdG8ubGVuZ3RoKSB7XG4gICAgICAgIHRoaXMuc2Nyb2xsdG8uZWFjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHZhciBuYXYgPSAkKHRoaXMpO1xuICAgICAgICAgICAgdmFyIGVsID0gbmF2LmZpbmQoJ2EnKTtcblxuICAgICAgICAgICAgZWwuY2xpY2soZnVuY3Rpb24oZSkge1xuICAgICAgICAgICAgICAgIHZhciBlbCA9ICQodGhpcyk7XG4gICAgICAgICAgICAgICAgc2Nyb2xsRWwoZWwsIGUpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vINCe0YLQtNC10LvRjNC90LDRjyDRgdGB0YvQu9C60LAgLSDRj9C60L7RgNGMINC6INCx0LvQvtC60YNcbiAgICBpZiAodGhpcy5zY3JvbGx0b1NpbmdsZS5sZW5ndGgpIHtcbiAgICAgICAgdGhpcy5zY3JvbGx0b1NpbmdsZS5jbGljayhmdW5jdGlvbihlKSB7XG4gICAgICAgICAgICB2YXIgZWwgPSAkKHRoaXMpO1xuICAgICAgICAgICAgc2Nyb2xsRWwoZWwsIGUpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBzY3JvbGxFbChlbCwgZSkge1xuICAgICAgICB2YXIgdGFyZ2V0ID0gZWwuYXR0cignaHJlZicpO1xuICAgICAgICB2YXIgcGFydFRvcCA9ICQodGFyZ2V0KS5vZmZzZXQoKS50b3A7XG5cbiAgICAgICAgJCgnaHRtbCwgYm9keScpLmFuaW1hdGUoe3Njcm9sbFRvcDogcGFydFRvcCArICdweCd9LCA1MDApO1xuXG4gICAgICAgIGUucHJldmVudERlZmF1bHQ7XG4gICAgfVxuICB9XG59XG5cbm5ldyBNZW51KCk7XG4iLCJjbGFzcyBQYWdpbmF0aW9uIHtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgIHRoaXMuaW5pdGlhbGl6ZSgpO1xuICB9XG5cbiAgaW5pdGlhbGl6ZSgpIHtcblxuICB9XG59XG5cbm5ldyBQYWdpbmF0aW9uKCk7XG4iLCJjbGFzcyBQb3BhcCB7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgdGhpcy5wb3B1cEltYWdlU2luZ2xlID0gJCgnW2RhdGEtcG9wdXAtaW1hZ2Utc2luZ2xlXScpO1xuICAgICAgICB0aGlzLnBvcHVwSW1hZ2VHYWxlcnkgPSAkKCdbZGF0YS1wb3B1cC1pbWFnZS1nYWxlcnldJyk7XG4gICAgICAgIHRoaXMucG9wdXBWaWRlbyA9ICQoJ1tkYXRhLXBvcHVwLXZpZGVvXScpO1xuICAgICAgICB0aGlzLnBvcHVwTW9kYWwgPSAkKCdbZGF0YS1wb3B1cC1tb2RhbF0nKTtcbiAgICAgICAgdGhpcy5wb3B1cEFqYXggPSAkKCdbZGF0YS1wb3B1cC1hamF4XScpO1xuICAgICAgICB0aGlzLnBvcHVwQWpheFRvcCA9ICQoJ1tkYXRhLXBvcHVwLWFqYXgtdG9wXScpO1xuXG4gICAgICAgIHRoaXMuaW5pdGlhbGl6ZSgpO1xuICAgIH1cblxuICAgIGluaXRpYWxpemUoKSB7XG5cbiAgICAgICAgLy8g0L7RgtC60YDRi9GC0LjQtSDRhNC+0YLQvlxuICAgICAgICB0aGlzLnBvcHVwSW1hZ2VTaW5nbGUubWFnbmlmaWNQb3B1cCh7XG4gICAgICAgICAgICB0eXBlOiAnaW1hZ2UnLFxuICAgICAgICAgICAgY2xvc2VPbkNvbnRlbnRDbGljazogdHJ1ZSxcbiAgICAgICAgICAgIGNsb3NlQnRuSW5zaWRlOiBmYWxzZSxcbiAgICAgICAgICAgIGZpeGVkQ29udGVudFBvczogdHJ1ZSxcbiAgICAgICAgICAgIG1haW5DbGFzczogJ21mcC1uby1tYXJnaW5zIG1mcC13aXRoLXpvb20nLCAvLyBjbGFzcyB0byByZW1vdmUgZGVmYXVsdCBtYXJnaW4gZnJvbSBsZWZ0IGFuZCByaWdodCBzaWRlXG4gICAgICAgICAgICBpbWFnZToge1xuICAgICAgICAgICAgICAgIHZlcnRpY2FsRml0OiB0cnVlXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgem9vbToge1xuICAgICAgICAgICAgICAgIGVuYWJsZWQ6IHRydWUsXG4gICAgICAgICAgICAgICAgZHVyYXRpb246IDMwMCAvLyBkb24ndCBmb2dldCB0byBjaGFuZ2UgdGhlIGR1cmF0aW9uIGFsc28gaW4gQ1NTXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vINC+0YLQutGA0YvRgtC40LUg0LPQsNC70LXRgNC10Lgg0YTQvtGC0L5cbiAgICAgICAgdGhpcy5wb3B1cEltYWdlR2FsZXJ5Lm1hZ25pZmljUG9wdXAoe1xuICAgICAgICAgICAgZGVsZWdhdGU6ICdhJyxcbiAgICAgICAgICAgIHR5cGU6ICdpbWFnZScsXG4gICAgICAgICAgICB0TG9hZGluZzogJ0xvYWRpbmcgaW1hZ2UgIyVjdXJyJS4uLicsXG4gICAgICAgICAgICBtYWluQ2xhc3M6ICdtZnAtaW1nLW1vYmlsZScsXG4gICAgICAgICAgICBnYWxsZXJ5OiB7XG4gICAgICAgICAgICAgICAgZW5hYmxlZDogdHJ1ZSxcbiAgICAgICAgICAgICAgICBuYXZpZ2F0ZUJ5SW1nQ2xpY2s6IHRydWUsXG4gICAgICAgICAgICAgICAgcHJlbG9hZDogWzAsIDFdIC8vIFdpbGwgcHJlbG9hZCAwIC0gYmVmb3JlIGN1cnJlbnQsIGFuZCAxIGFmdGVyIHRoZSBjdXJyZW50IGltYWdlXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgaW1hZ2U6IHtcbiAgICAgICAgICAgICAgICB0RXJyb3I6ICc8YSBocmVmPVwiJXVybCVcIj5UaGUgaW1hZ2UgIyVjdXJyJTwvYT4gY291bGQgbm90IGJlIGxvYWRlZC4nLFxuICAgICAgICAgICAgICAgIHRpdGxlU3JjOiBmdW5jdGlvbihpdGVtKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBpdGVtLmVsLmF0dHIoJ3RpdGxlJykgKyAnPHNtYWxsPmJ5IE1hcnNlbCBWYW4gT29zdGVuPC9zbWFsbD4nO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8g0L7RgtC60YDRi9GC0LjQtSDQstC40LTQtdC+INC40LvQuCDQutCw0YDRgtGLXG4gICAgICAgIHRoaXMucG9wdXBWaWRlby5tYWduaWZpY1BvcHVwKHtcbiAgICAgICAgICAgIGRpc2FibGVPbjogNzAwLFxuICAgICAgICAgICAgdHlwZTogJ2lmcmFtZScsXG4gICAgICAgICAgICBtYWluQ2xhc3M6ICdtZnAtZmFkZScsXG4gICAgICAgICAgICByZW1vdmFsRGVsYXk6IDE2MCxcbiAgICAgICAgICAgIHByZWxvYWRlcjogZmFsc2UsXG4gICAgICAgICAgICBmaXhlZENvbnRlbnRQb3M6IGZhbHNlXG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vINCc0L7QtNCw0LvRjNC90L7QtSDQvtC60L3QvlxuICAgICAgICB0aGlzLnBvcHVwTW9kYWwubWFnbmlmaWNQb3B1cCh7XG4gICAgICAgICAgICB0eXBlOiAnaW5saW5lJyxcbiAgICAgICAgICAgIGZvY3VzOiAnI25hbWUnLFxuICAgICAgICAgICAgY2xvc2VPbkNvbnRlbnRDbGljazogdHJ1ZSxcbiAgICAgICAgICAgIHByZWxvYWRlcjogZmFsc2UsXG4gICAgICAgICAgICBmb2N1czogJyN1c2VybmFtZScsXG4gICAgICAgICAgICBtb2RhbDogdHJ1ZSxcbiAgICAgICAgICAgIGNhbGxiYWNrczoge1xuICAgICAgICAgICAgICAgIGJlZm9yZU9wZW46IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgICAgICBpZiAoJCh3aW5kb3cpLndpZHRoKCkgPCA3MDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc3QuZm9jdXMgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc3QuZm9jdXMgPSAnI25hbWUnO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyDQnNC+0LTQsNC70YzQvdC+0LUg0L7QutC90L4g0YEg0L/QvtC00LPRgNGD0LfQutC+0Lkg0LTQsNC90L3Ri9GFINGH0LXRgNC10LcgYWpheFxuICAgICAgICB0aGlzLnBvcHVwQWpheC5tYWduaWZpY1BvcHVwKHtcbiAgICAgICAgICAgIHR5cGU6ICdhamF4J1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyDQnNC+0LTQsNC70YzQvdC+0LUg0L7QutC90L4g0YEg0L/QvtC00LPRgNGD0LfQutC+0Lkg0LTQsNC90L3Ri9GFINGH0LXRgNC10LcgYWpheCAtINGE0LjQutGB0LjRgNC+0LLQsNC90L3QviDRgdCy0LXRgNGF0YMg0Lgg0LjQvNC10LXRgiDRgdCy0L7RjiDQv9GA0L7QutGA0YPRgtC60YNcbiAgICAgICAgdGhpcy5wb3B1cEFqYXhUb3AubWFnbmlmaWNQb3B1cCh7XG4gICAgICAgICAgICB0eXBlOiAnYWpheCcsXG4gICAgICAgICAgICBhbGlnblRvcDogdHJ1ZSxcbiAgICAgICAgICAgIG92ZXJmbG93WTogJ3Njcm9sbCdcbiAgICAgICAgfSk7XG4gICAgfVxufVxuXG5uZXcgUG9wYXAoKTsiLCJjbGFzcyBTbGlkZXIge1xuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHRoaXMuc2xpZGVyID0gJCgnW2RhdGEtc2xpZGVyXScpO1xuICAgICAgICB0aGlzLnNsaWRlckNhcm91c2VsID0gJCgnW2RhdGEtc2xpZGVyLWNhcm91c2VsXScpO1xuICAgICAgICB0aGlzLmluaXRpYWxpemUoKTtcbiAgICB9XG5cbiAgICBpbml0aWFsaXplKCkge1xuICAgICAgICB2YXIgbXlTd2lwZXIgPSBuZXcgU3dpcGVyKCdbZGF0YS1zbGlkZXJdJywge1xuICAgICAgICAgICAgLy8gT3B0aW9uYWwgcGFyYW1ldGVyc1xuICAgICAgICAgICAgc2xpZGVzUGVyVmlldzogNCxcbiAgICAgICAgICAgIHNwYWNlQmV0d2VlbjogMzAsXG4gICAgICAgICAgICBmcmVlTW9kZTogdHJ1ZSxcbiAgICAgICAgICAgIGxvb3A6IGZhbHNlLFxuXG4gICAgICAgICAgICAvLyBJZiB3ZSBuZWVkIHBhZ2luYXRpb25cbiAgICAgICAgICAgIHBhZ2luYXRpb246IHtcbiAgICAgICAgICAgICAgICBlbDogJy5zd2lwZXItcGFnaW5hdGlvbicsXG4gICAgICAgICAgICB9LFxuXG4gICAgICAgICAgICAvLyBOYXZpZ2F0aW9uIGFycm93c1xuICAgICAgICAgICAgbmF2aWdhdGlvbjoge1xuICAgICAgICAgICAgICAgIG5leHRFbDogJy5zd2lwZXItYnV0dG9uLW5leHQnLFxuICAgICAgICAgICAgICAgIHByZXZFbDogJy5zd2lwZXItYnV0dG9uLXByZXYnLFxuICAgICAgICAgICAgfSxcblxuICAgICAgICAgICAgLy8gQW5kIGlmIHdlIG5lZWQgc2Nyb2xsYmFyXG4gICAgICAgICAgICBzY3JvbGxiYXI6IHtcbiAgICAgICAgICAgICAgICBlbDogJy5zd2lwZXItc2Nyb2xsYmFyJyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pXG4gICAgICAgIHZhciBzd2lwZXJFdmVudHMgPSBuZXcgU3dpcGVyKCdbZGF0YS1zbGlkZXItZXZlbnRzXScsIHtcbiAgICAgICAgICAgIGxvb3A6IHRydWUsXG4gICAgICAgICAgICBwYWdpbmF0aW9uOiB7XG4gICAgICAgICAgICAgICAgZWw6ICcuc3dpcGVyLXBhZ2luYXRpb24nLFxuICAgICAgICAgICAgICAgIGNsaWNrYWJsZTogdHJ1ZSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pXG4gICAgICAgIHZhciBzd2lwZXJOZXdzID0gbmV3IFN3aXBlcignW2RhdGEtc2xpZGVyLW5ld3NdJywge1xuICAgICAgICAgICAgbG9vcDogZmFsc2UsXG4gICAgICAgICAgICBzbGlkZXNQZXJWaWV3OiAxLFxuICAgICAgICAgICAgc3BhY2VCZXR3ZWVuOiAxNixcbiAgICAgICAgICAgIG5hdmlnYXRpb246IHtcbiAgICAgICAgICAgICAgICBuZXh0RWw6ICcuc3dpcGVyLWJ1dHRvbi1uZXh0JyxcbiAgICAgICAgICAgICAgICBwcmV2RWw6ICcuc3dpcGVyLWJ1dHRvbi1wcmV2JyxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBicmVha3BvaW50czoge1xuICAgICAgICAgICAgICAgIDE5MjA6IHtcbiAgICAgICAgICAgICAgICAgICAgc2xpZGVzUGVyVmlldzogMyxcbiAgICAgICAgICAgICAgICAgICAgc3BhY2VCZXR3ZWVuOiAzMCxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIDEwMjQ6IHtcbiAgICAgICAgICAgICAgICAgICAgc2xpZGVzUGVyVmlldzogMyxcbiAgICAgICAgICAgICAgICAgICAgc3BhY2VCZXR3ZWVuOiAzMCxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIDc2ODoge1xuICAgICAgICAgICAgICAgICAgICBzbGlkZXNQZXJWaWV3OiAyLFxuICAgICAgICAgICAgICAgICAgICBzcGFjZUJldHdlZW46IDEwLFxuXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAzMjA6IHtcbiAgICAgICAgICAgICAgICAgICAgc2xpZGVzUGVyVmlldzogMSxcbiAgICAgICAgICAgICAgICAgICAgc3BhY2VCZXR3ZWVuOiAxNixcbiAgICAgICAgICAgICAgICAgICAgZnJlZU1vZGU6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIGxvb3A6IGZhbHNlLFxuICAgICAgICAgICAgICAgIH0sXG5cblxuXG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cbn1cblxubmV3IFNsaWRlcigpOyIsImNsYXNzIFRhYnMge1xuXG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHRoaXMudGFicyA9ICQoJ1tkYXRhLXRhYnNdJyk7XG4gICAgICAgIHRoaXMudGFic1NsaWRlciA9ICQoJ1tkYXRhLXRhYnMtc2xpZGVyXScpO1xuICAgICAgICB0aGlzLmluaXRpYWxpemUoKTtcbiAgICB9XG5cbiAgICBpbml0aWFsaXplKCkge1xuICAgICAgICBpZiAodGhpcy50YWJzLmxlbmd0aCkge1xuICAgICAgICAgICAgdmFyIHRhYnMgPSB0aGlzLnRhYnM7XG5cbiAgICAgICAgICAgICQoJ1tkYXRhLXRhYnMtbGlua10nKS5jbGljayhmdW5jdGlvbihlKSB7XG4gICAgICAgICAgICAgICAgdmFyIGVsID0gJCh0aGlzKTtcbiAgICAgICAgICAgICAgICB2YXIgaGVhZCA9IGVsLmNsb3Nlc3QoJ1tkYXRhLXRhYnMtaGVhZF0nKTtcbiAgICAgICAgICAgICAgICB2YXIgbGluayA9IGhlYWQuZmluZCgnW2RhdGEtdGFicy1saW5rXScpO1xuICAgICAgICAgICAgICAgIHZhciBpbmRleCA9IGVsLnBhcmVudCgpLmluZGV4KCk7XG5cbiAgICAgICAgICAgICAgICB2YXIgcGFyZW50ID0gZWwuY2xvc2VzdCgnW2RhdGEtdGFic10nKTtcbiAgICAgICAgICAgICAgICB2YXIgYm9keSA9IHBhcmVudC5maW5kKCdbZGF0YS10YWJzLWJvZHldJyk7XG4gICAgICAgICAgICAgICAgdmFyIGl0ZW0gPSBib2R5LmNoaWxkcmVuKCk7XG5cbiAgICAgICAgICAgICAgICBsaW5rLnJlbW92ZUNsYXNzKCdhY3RpdmUnKTtcbiAgICAgICAgICAgICAgICBlbC5hZGRDbGFzcygnYWN0aXZlJyk7XG5cbiAgICAgICAgICAgICAgICBpdGVtLnJlbW92ZUNsYXNzKCdhY3RpdmUnKTtcbiAgICAgICAgICAgICAgICBpdGVtLmVxKGluZGV4KS5hZGRDbGFzcygnYWN0aXZlJyk7XG5cbiAgICAgICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLnRhYnNTbGlkZXIubGVuZ3RoKSB7XG4gICAgICAgICAgICB2YXIgdGFic1NsaWRlciA9IHRoaXMudGFic1NsaWRlcjtcblxuICAgICAgICAgICAgdGFic1NsaWRlci5lYWNoKGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICAgIHZhciB0YWJzUyA9ICQodGhpcyk7XG4gICAgICAgICAgICAgICAgdmFyIGhlYWQgPSB0YWJzUy5maW5kKCcudGFicy1zbGlkZXJfX2hlYWQnKTtcbiAgICAgICAgICAgICAgICB2YXIgYm9keSA9IHRhYnNTLmZpbmQoJy50YWJzLXNsaWRlcl9fYm9keScpO1xuICAgICAgICAgICAgICAgIHZhciBhY3RpdmUgPSAwO1xuXG4gICAgICAgICAgICAgICAgaWYgKHRhYnNTLmF0dHIoJ2RhdGEtdGFicy1pbml0JykpIHtcbiAgICAgICAgICAgICAgICAgICAgYWN0aXZlID0gdGFic1MuYXR0cignZGF0YS10YWJzLWluaXQnKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoIXRhYnNTLmhhc0NsYXNzKCdub2FjdGl2ZScpKSB7XG4gICAgICAgICAgICAgICAgICAgIGJvZHkuY2hpbGRyZW4oKS5lcShhY3RpdmUpLmFkZENsYXNzKCdhY3RpdmUnKTtcbiAgICAgICAgICAgICAgICAgICAgaGVhZC5jaGlsZHJlbigpLmVxKGFjdGl2ZSkuYWRkQ2xhc3MoJ2FjdGl2ZScpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGhlYWQuZmluZCgnLnRhYnMtc2xpZGVyX19oZWFkLWxpbmsnKS5jbGljayhmdW5jdGlvbihlKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciB0YWIgPSAkKHRoaXMpO1xuICAgICAgICAgICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICAgICAgICAgIHRhYkNsaWNrKHRhYik7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9KTtcblxuICAgICAgICAgICAgdmFyIHd3ID0gJCh3aW5kb3cpLndpZHRoKCk7XG4gICAgICAgICAgICB0YWJzSGVhZGVyKHd3KTtcbiAgICAgICAgICAgIHRhYnNCb2R5KCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyDQmtC70LjQuiDQv9C+INGC0LDQsdGDXG4gICAgICAgIGZ1bmN0aW9uIHRhYkNsaWNrKHRhYikge1xuICAgICAgICAgICAgdmFyIHRhYnMgPSB0YWIucGFyZW50cygnW2RhdGEtdGFicy1zbGlkZXJdJyk7XG4gICAgICAgICAgICB2YXIgdGFiID0gdGFiO1xuICAgICAgICAgICAgdmFyIGhlYWQgPSB0YWJzLmZpbmQoJy5qcy10YWJzLWhlYWQnKTtcbiAgICAgICAgICAgIHZhciBib2R5ID0gdGFicy5maW5kKCcuanMtdGFicy1ib2R5Jyk7XG4gICAgICAgICAgICB2YXIgY2hpbGQgPSBoZWFkLmNoaWxkcmVuKCk7XG4gICAgICAgICAgICB2YXIgc2xpZGVyID0gaGVhZC5maW5kKCcuc2xpY2stbGlzdCcpO1xuXG4gICAgICAgICAgICBpZiAoIXNsaWRlci5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICB2YXIgbnVtID0gdGFiLnBhcmVudCgpLmluZGV4KCk7XG4gICAgICAgICAgICAgICAgYm9keS5zbGljaygnc2xpY2tHb1RvJywgbnVtLCBmYWxzZSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHZhciBudW0gPSB0YWIucGFyZW50cygnLnNsaWNrLXNsaWRlJykuaW5kZXgoKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY2hpbGQucmVtb3ZlQ2xhc3MoJ2FjdGl2ZScpO1xuICAgICAgICAgICAgY2hpbGQuZXEobnVtKS5hZGRDbGFzcygnYWN0aXZlJyk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyDQs9C10L3QtdGA0LDRhtC40Y8g0LfQsNCz0L7Qu9C+0LLQutCwINGC0LDQsdC+0LIg0LIg0YHQu9Cw0LnQtNC10YBcbiAgICAgICAgZnVuY3Rpb24gdGFic0hlYWRlcih3dykge1xuICAgICAgICAgICAgdmFyIHd3ID0gd3c7XG4gICAgICAgICAgICB2YXIgaGVhZCA9ICQoJy5qcy10YWJzLWhlYWQnKTtcbiAgICAgICAgICAgIHZhciBzbGlkZXIgPSBoZWFkLmZpbmQoJy5zbGljay1saXN0Jyk7XG5cbiAgICAgICAgICAgIGlmICh3dyA8IDEwMjQpIHtcbiAgICAgICAgICAgICAgICBpZiAoIWhlYWQuaGFzQ2xhc3MoJ2pzLW5vdC1zbGlkZXInKSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAoIXNsaWRlci5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGhlYWQuc2xpY2soe1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbmZpbml0ZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2xpZGVzVG9TaG93OiAxLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzbGlkZXNUb1Njcm9sbDogMSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYXJyb3dzOiB0cnVlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAub24oJ2FmdGVyQ2hhbmdlJywgZnVuY3Rpb24oZXZlbnQsIHNsaWNrLCBjdXJyZW50U2xpZGUsIG5leHRTbGlkZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgdGFiID0gaGVhZC5maW5kKCcudGFicy1zbGlkZXJfX2hlYWQtbGluaycpLmVxKGN1cnJlbnRTbGlkZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0YWJzID0gdGFiLnBhcmVudHMoJ1tkYXRhLXRhYnMtc2xpZGVyXScpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgYm9keSA9IHRhYnMuZmluZCgnLmpzLXRhYnMtYm9keScpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgbnVtID0gdGFiLnBhcmVudHMoJy5zbGljay1zbGlkZScpLmluZGV4KCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhYkNsaWNrKHRhYik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJvZHkuc2xpY2soJ3NsaWNrR29UbycsIG51bSwgZmFsc2UpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGlmIChzbGlkZXIubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICAgIGhlYWQuc2xpY2soJ3Vuc2xpY2snKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBmdW5jdGlvbiB0YWJzQm9keSgpIHtcbiAgICAgICAgICAgIHZhciBib2R5ID0gJCgnLmpzLXRhYnMtYm9keScpO1xuICAgICAgICAgICAgdmFyIGhlYWQgPSAkKCcuanMtdGFicy1oZWFkJyk7XG4gICAgICAgICAgICB2YXIgc2xpZGVyID0gYm9keS5maW5kKCcuc2xpY2stbGlzdCcpO1xuICAgICAgICAgICAgdmFyIHRhc2xpZGVySCA9IGhlYWQuZmluZCgnLnNsaWNrLWxpc3QnKTtcblxuICAgICAgICAgICAgaWYgKCFib2R5Lmhhc0NsYXNzKCdqcy1ub3Qtc2xpZGVyJykpIHtcbiAgICAgICAgICAgICAgICBpZiAoIXNsaWRlci5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgYm9keS5zbGljayh7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaW5maW5pdGU6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2xpZGVzVG9TaG93OiAxLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNsaWRlc1RvU2Nyb2xsOiAxLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFycm93czogdHJ1ZVxuICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgIC5vbignYWZ0ZXJDaGFuZ2UnLCBmdW5jdGlvbihldmVudCwgc2xpY2ssIGN1cnJlbnRTbGlkZSwgbmV4dFNsaWRlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGhlYWQgPSAkKCcuanMtdGFicy1oZWFkJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHRhYiA9IGhlYWQuZmluZCgnLnRhYnMtc2xpZGVyX19oZWFkLWxpbmsnKS5lcShjdXJyZW50U2xpZGUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciB0YWJzID0gdGFiLnBhcmVudHMoJ1tkYXRhLXRhYnMtc2xpZGVyXScpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBib2R5ID0gdGFicy5maW5kKCcuanMtdGFicy1ib2R5Jyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIG51bSA9IHRhYi5wYXJlbnRzKCcuc2xpY2stc2xpZGUnKS5pbmRleCgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRhYkNsaWNrKHRhYik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYm9keS5zbGljaygnc2xpY2tHb1RvJywgbnVtLCBmYWxzZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHRhc2xpZGVySC5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaGVhZC5zbGljaygnc2xpY2tHb1RvJywgbnVtLCBmYWxzZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cblxuICAgIH1cbn1cblxubmV3IFRhYnMoKTtcbiJdLCJzb3VyY2VSb290IjoiIn0=