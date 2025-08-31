var wms_layers = [];

var format_groceries_0 = new ol.format.GeoJSON();
var features_groceries_0 = format_groceries_0.readFeatures(json_groceries_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_groceries_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_groceries_0.addFeatures(features_groceries_0);
var lyr_groceries_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_groceries_0, 
                style: style_groceries_0,
                popuplayertitle: "groceries",
                interactive: true,
                title: '<img src="styles/legend/groceries_0.png" /> groceries'
            });

lyr_groceries_0.setVisible(true);
var layersList = [lyr_groceries_0];
lyr_groceries_0.set('fieldAliases', {'Id': 'Id', 'Field': 'Field', });
lyr_groceries_0.set('fieldImages', {'Id': '', 'Field': '', });
lyr_groceries_0.set('fieldLabels', {'Id': 'no label', 'Field': 'no label', });
lyr_groceries_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});