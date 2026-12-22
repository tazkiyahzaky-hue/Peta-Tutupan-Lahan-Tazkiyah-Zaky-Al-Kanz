var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_TutupanLahan_1 = new ol.format.GeoJSON();
var features_TutupanLahan_1 = format_TutupanLahan_1.readFeatures(json_TutupanLahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TutupanLahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TutupanLahan_1.addFeatures(features_TutupanLahan_1);
var lyr_TutupanLahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TutupanLahan_1, 
                style: style_TutupanLahan_1,
                popuplayertitle: 'Tutupan Lahan',
                interactive: true,
    title: 'Tutupan Lahan<br />\
    <img src="styles/legend/TutupanLahan_1_0.png" /> Hutan<br />\
    <img src="styles/legend/TutupanLahan_1_1.png" /> Kebun<br />\
    <img src="styles/legend/TutupanLahan_1_2.png" /> Ladang<br />\
    <img src="styles/legend/TutupanLahan_1_3.png" /> Padang Rumput<br />\
    <img src="styles/legend/TutupanLahan_1_4.png" /> Permukiman<br />\
    <img src="styles/legend/TutupanLahan_1_5.png" /> Sawah Irigasi<br />\
    <img src="styles/legend/TutupanLahan_1_6.png" /> Semak<br />\
    <img src="styles/legend/TutupanLahan_1_7.png" /> Sungai<br />\
    <img src="styles/legend/TutupanLahan_1_8.png" /> <br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_TutupanLahan_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_TutupanLahan_1];
lyr_TutupanLahan_1.set('fieldAliases', {'id': 'id', 'tutupan la': 'tutupan la', 'nilai CP': 'nilai CP', });
lyr_TutupanLahan_1.set('fieldImages', {'id': 'TextEdit', 'tutupan la': 'TextEdit', 'nilai CP': 'TextEdit', });
lyr_TutupanLahan_1.set('fieldLabels', {'id': 'no label', 'tutupan la': 'inline label - always visible', 'nilai CP': 'no label', });
lyr_TutupanLahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});