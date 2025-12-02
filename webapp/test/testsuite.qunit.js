sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: de.philipp",
		defaults: {
			page: "ui5://test-resources/de/philipp/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "de/philipp/",
				never: "test-resources/de/philipp/"
			},
			loader: {
				paths: {
					"de/philipp": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for de.philipp"
			},
			"integration/opaTests": {
				title: "Integration tests for de.philipp"
			}
		}
	};
});
