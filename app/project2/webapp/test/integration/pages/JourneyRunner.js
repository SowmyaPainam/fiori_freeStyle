sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project2/test/integration/pages/auditList",
	"project2/test/integration/pages/auditObjectPage"
], function (JourneyRunner, auditList, auditObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project2') + '/test/flp.html#app-preview',
        pages: {
			onTheauditList: auditList,
			onTheauditObjectPage: auditObjectPage
        },
        async: true
    });

    return runner;
});

