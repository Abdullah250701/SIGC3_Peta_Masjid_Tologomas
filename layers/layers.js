var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_bataskelurahantologomas_1 = new ol.format.GeoJSON();
var features_bataskelurahantologomas_1 = format_bataskelurahantologomas_1.readFeatures(json_bataskelurahantologomas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bataskelurahantologomas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bataskelurahantologomas_1.addFeatures(features_bataskelurahantologomas_1);
var lyr_bataskelurahantologomas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bataskelurahantologomas_1, 
                style: style_bataskelurahantologomas_1,
                popuplayertitle: 'batas kelurahan tologomas',
                interactive: true,
                title: '<img src="styles/legend/bataskelurahantologomas_1.png" /> batas kelurahan tologomas'
            });
var format_PolygonPemukiman_2 = new ol.format.GeoJSON();
var features_PolygonPemukiman_2 = format_PolygonPemukiman_2.readFeatures(json_PolygonPemukiman_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PolygonPemukiman_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PolygonPemukiman_2.addFeatures(features_PolygonPemukiman_2);
var lyr_PolygonPemukiman_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PolygonPemukiman_2, 
                style: style_PolygonPemukiman_2,
                popuplayertitle: 'Polygon Pemukiman',
                interactive: true,
                title: '<img src="styles/legend/PolygonPemukiman_2.png" /> Polygon Pemukiman'
            });
var format_polygonpersawahan_3 = new ol.format.GeoJSON();
var features_polygonpersawahan_3 = format_polygonpersawahan_3.readFeatures(json_polygonpersawahan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_polygonpersawahan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_polygonpersawahan_3.addFeatures(features_polygonpersawahan_3);
var lyr_polygonpersawahan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_polygonpersawahan_3, 
                style: style_polygonpersawahan_3,
                popuplayertitle: 'polygon persawahan',
                interactive: true,
                title: '<img src="styles/legend/polygonpersawahan_3.png" /> polygon persawahan'
            });
var format_PolygonFasilitasUMUM_4 = new ol.format.GeoJSON();
var features_PolygonFasilitasUMUM_4 = format_PolygonFasilitasUMUM_4.readFeatures(json_PolygonFasilitasUMUM_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PolygonFasilitasUMUM_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PolygonFasilitasUMUM_4.addFeatures(features_PolygonFasilitasUMUM_4);
var lyr_PolygonFasilitasUMUM_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PolygonFasilitasUMUM_4, 
                style: style_PolygonFasilitasUMUM_4,
                popuplayertitle: 'Polygon Fasilitas UMUM',
                interactive: true,
                title: '<img src="styles/legend/PolygonFasilitasUMUM_4.png" /> Polygon Fasilitas UMUM'
            });
var format_Building_5 = new ol.format.GeoJSON();
var features_Building_5 = format_Building_5.readFeatures(json_Building_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Building_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Building_5.addFeatures(features_Building_5);
var lyr_Building_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Building_5, 
                style: style_Building_5,
                popuplayertitle: 'Building',
                interactive: true,
                title: '<img src="styles/legend/Building_5.png" /> Building'
            });
var format_BuildingAI_6 = new ol.format.GeoJSON();
var features_BuildingAI_6 = format_BuildingAI_6.readFeatures(json_BuildingAI_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BuildingAI_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BuildingAI_6.addFeatures(features_BuildingAI_6);
var lyr_BuildingAI_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BuildingAI_6, 
                style: style_BuildingAI_6,
                popuplayertitle: 'Building AI',
                interactive: true,
                title: '<img src="styles/legend/BuildingAI_6.png" /> Building AI'
            });
var format_mesjidtologmas_7 = new ol.format.GeoJSON();
var features_mesjidtologmas_7 = format_mesjidtologmas_7.readFeatures(json_mesjidtologmas_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mesjidtologmas_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mesjidtologmas_7.addFeatures(features_mesjidtologmas_7);
var lyr_mesjidtologmas_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mesjidtologmas_7, 
                style: style_mesjidtologmas_7,
                popuplayertitle: 'mesjid tologmas',
                interactive: true,
                title: '<img src="styles/legend/mesjidtologmas_7.png" /> mesjid tologmas'
            });
var format_JlRayatologomas_8 = new ol.format.GeoJSON();
var features_JlRayatologomas_8 = format_JlRayatologomas_8.readFeatures(json_JlRayatologomas_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlRayatologomas_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlRayatologomas_8.addFeatures(features_JlRayatologomas_8);
var lyr_JlRayatologomas_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlRayatologomas_8, 
                style: style_JlRayatologomas_8,
                popuplayertitle: 'Jl. Raya tologomas',
                interactive: true,
                title: '<img src="styles/legend/JlRayatologomas_8.png" /> Jl. Raya tologomas'
            });
var format_JlGang_9 = new ol.format.GeoJSON();
var features_JlGang_9 = format_JlGang_9.readFeatures(json_JlGang_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlGang_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlGang_9.addFeatures(features_JlGang_9);
var lyr_JlGang_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlGang_9, 
                style: style_JlGang_9,
                popuplayertitle: 'Jl. Gang',
                interactive: true,
                title: '<img src="styles/legend/JlGang_9.png" /> Jl. Gang'
            });
var format_JlPerumahan_10 = new ol.format.GeoJSON();
var features_JlPerumahan_10 = format_JlPerumahan_10.readFeatures(json_JlPerumahan_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlPerumahan_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlPerumahan_10.addFeatures(features_JlPerumahan_10);
var lyr_JlPerumahan_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlPerumahan_10, 
                style: style_JlPerumahan_10,
                popuplayertitle: 'Jl. Perumahan',
                interactive: true,
                title: '<img src="styles/legend/JlPerumahan_10.png" /> Jl. Perumahan'
            });
var format_jlRumasakitUMM_11 = new ol.format.GeoJSON();
var features_jlRumasakitUMM_11 = format_jlRumasakitUMM_11.readFeatures(json_jlRumasakitUMM_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlRumasakitUMM_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlRumasakitUMM_11.addFeatures(features_jlRumasakitUMM_11);
var lyr_jlRumasakitUMM_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlRumasakitUMM_11, 
                style: style_jlRumasakitUMM_11,
                popuplayertitle: 'jl. Ruma sakit UMM',
                interactive: true,
                title: '<img src="styles/legend/jlRumasakitUMM_11.png" /> jl. Ruma sakit UMM'
            });
var format_SungaiBrantas_12 = new ol.format.GeoJSON();
var features_SungaiBrantas_12 = format_SungaiBrantas_12.readFeatures(json_SungaiBrantas_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SungaiBrantas_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SungaiBrantas_12.addFeatures(features_SungaiBrantas_12);
var lyr_SungaiBrantas_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SungaiBrantas_12, 
                style: style_SungaiBrantas_12,
                popuplayertitle: 'Sungai Brantas',
                interactive: true,
                title: '<img src="styles/legend/SungaiBrantas_12.png" /> Sungai Brantas'
            });
var format_Background_13 = new ol.format.GeoJSON();
var features_Background_13 = format_Background_13.readFeatures(json_Background_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Background_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Background_13.addFeatures(features_Background_13);
var lyr_Background_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Background_13, 
                style: style_Background_13,
                popuplayertitle: 'Background',
                interactive: true,
                title: '<img src="styles/legend/Background_13.png" /> Background'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_bataskelurahantologomas_1.setVisible(true);lyr_PolygonPemukiman_2.setVisible(true);lyr_polygonpersawahan_3.setVisible(true);lyr_PolygonFasilitasUMUM_4.setVisible(true);lyr_Building_5.setVisible(true);lyr_BuildingAI_6.setVisible(true);lyr_mesjidtologmas_7.setVisible(true);lyr_JlRayatologomas_8.setVisible(true);lyr_JlGang_9.setVisible(true);lyr_JlPerumahan_10.setVisible(true);lyr_jlRumasakitUMM_11.setVisible(true);lyr_SungaiBrantas_12.setVisible(true);lyr_Background_13.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_bataskelurahantologomas_1,lyr_PolygonPemukiman_2,lyr_polygonpersawahan_3,lyr_PolygonFasilitasUMUM_4,lyr_Building_5,lyr_BuildingAI_6,lyr_mesjidtologmas_7,lyr_JlRayatologomas_8,lyr_JlGang_9,lyr_JlPerumahan_10,lyr_jlRumasakitUMM_11,lyr_SungaiBrantas_12,lyr_Background_13];
lyr_bataskelurahantologomas_1.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Kode Pos': 'Kode Pos', 'penduduk': 'penduduk', 'Luas_M': 'Luas_M', 'Luas_HA': 'Luas_HA', });
lyr_PolygonPemukiman_2.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Luas_M': 'Luas_M', 'Luas_HA': 'Luas_HA', });
lyr_polygonpersawahan_3.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Luas_M': 'Luas_M', 'Luas_HA': 'Luas_HA', });
lyr_PolygonFasilitasUMUM_4.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'No.Hp': 'No.Hp', 'Luas_M': 'Luas_M', 'Luas_HA': 'Luas_HA', });
lyr_Building_5.set('fieldAliases', {});
lyr_BuildingAI_6.set('fieldAliases', {'FID': 'FID', });
lyr_mesjidtologmas_7.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Alamat': 'Alamat', 'No. tlp': 'No. tlp', });
lyr_JlRayatologomas_8.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang_M': 'Panjang_M', 'Panjang_KM': 'Panjang_KM', });
lyr_JlGang_9.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang_M': 'Panjang_M', 'Panjang_KM': 'Panjang_KM', });
lyr_JlPerumahan_10.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang_M': 'Panjang_M', 'Panjang_KM': 'Panjang_KM', });
lyr_jlRumasakitUMM_11.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang_M': 'Panjang_M', 'Panjang_KM': 'Panjang_KM', });
lyr_SungaiBrantas_12.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang_M': 'Panjang_M', 'Panjang_KM': 'Panjang_KM', });
lyr_Background_13.set('fieldAliases', {});
lyr_bataskelurahantologomas_1.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Kode Pos': 'TextEdit', 'penduduk': 'TextEdit', 'Luas_M': '', 'Luas_HA': '', });
lyr_PolygonPemukiman_2.set('fieldImages', {'id': '', 'Nama': '', 'Luas_M': '', 'Luas_HA': '', });
lyr_polygonpersawahan_3.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Luas_M': 'TextEdit', 'Luas_HA': 'TextEdit', });
lyr_PolygonFasilitasUMUM_4.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'No.Hp': 'TextEdit', 'Luas_M': 'TextEdit', 'Luas_HA': 'TextEdit', });
lyr_Building_5.set('fieldImages', {});
lyr_BuildingAI_6.set('fieldImages', {'FID': 'TextEdit', });
lyr_mesjidtologmas_7.set('fieldImages', {'id': '', 'Nama': '', 'Alamat': '', 'No. tlp': '', });
lyr_JlRayatologomas_8.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Panjang_M': 'TextEdit', 'Panjang_KM': 'TextEdit', });
lyr_JlGang_9.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Panjang_M': 'TextEdit', 'Panjang_KM': 'TextEdit', });
lyr_JlPerumahan_10.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Panjang_M': 'TextEdit', 'Panjang_KM': 'TextEdit', });
lyr_jlRumasakitUMM_11.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Panjang_M': 'TextEdit', 'Panjang_KM': 'TextEdit', });
lyr_SungaiBrantas_12.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Panjang_M': 'TextEdit', 'Panjang_KM': 'TextEdit', });
lyr_Background_13.set('fieldImages', {});
lyr_bataskelurahantologomas_1.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Kode Pos': 'no label', 'penduduk': 'no label', 'Luas_M': 'no label', 'Luas_HA': 'no label', });
lyr_PolygonPemukiman_2.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Luas_M': 'no label', 'Luas_HA': 'no label', });
lyr_polygonpersawahan_3.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Luas_M': 'no label', 'Luas_HA': 'no label', });
lyr_PolygonFasilitasUMUM_4.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'No.Hp': 'no label', 'Luas_M': 'no label', 'Luas_HA': 'no label', });
lyr_Building_5.set('fieldLabels', {});
lyr_BuildingAI_6.set('fieldLabels', {'FID': 'no label', });
lyr_mesjidtologmas_7.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Alamat': 'no label', 'No. tlp': 'no label', });
lyr_JlRayatologomas_8.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang_M': 'no label', 'Panjang_KM': 'no label', });
lyr_JlGang_9.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang_M': 'no label', 'Panjang_KM': 'no label', });
lyr_JlPerumahan_10.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang_M': 'no label', 'Panjang_KM': 'no label', });
lyr_jlRumasakitUMM_11.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang_M': 'no label', 'Panjang_KM': 'no label', });
lyr_SungaiBrantas_12.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang_M': 'no label', 'Panjang_KM': 'no label', });
lyr_Background_13.set('fieldLabels', {});
lyr_Background_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});