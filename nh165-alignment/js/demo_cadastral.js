/**
 * Demo Cadastral GeoJSON Generator
 * Generates realistic parcel polygons (both acquired GO parcels and adjacent non-acquired parcels)
 * around each village centroid so the application can be previewed and tested immediately
 * without requiring live Bhuvan WFS/CORS access or a local shapefile export.
 */

(function () {
  function approxRectPolygon(centerLat, centerLng, areaHa, indexOffset) {
    // 1 Ha = 10,000 m^2. Choose a realistic parcel aspect ratio (~1.4:1)
    const areaM2 = Math.max(areaHa, 0.04) * 10000;
    const widthM = Math.sqrt(areaM2 * 1.4);
    const heightM = areaM2 / widthM;

    // Convert meters to degrees at ~16.54 deg N
    const mPerDegLat = 110660;
    const mPerDegLng = 106750;

    // Arrange parcels in a neat staggered grid along a road corridor
    const cols = 6;
    const col = indexOffset % cols;
    const row = Math.floor(indexOffset / cols);

    const spacingLng = 0.0011;
    const spacingLat = 0.00085;

    const cLat = centerLat + (row - 1.5) * spacingLat;
    const cLng = centerLng + (col - 2.5) * spacingLng;

    const dLat = (heightM / 2) / mPerDegLat;
    const dLng = (widthM / 2) / mPerDegLng;

    // Slight skew so parcels look like real surveyed cadastral plots
    const skew = ((indexOffset % 3) - 1) * 0.00006;

    return [[
      [+(cLng - dLng).toFixed(6), +(cLat - dLat).toFixed(6)],
      [+(cLng + dLng + skew).toFixed(6), +(cLat - dLat).toFixed(6)],
      [+(cLng + dLng).toFixed(6), +(cLat + dLat).toFixed(6)],
      [+(cLng - dLng - skew).toFixed(6), +(cLat + dLat).toFixed(6)],
      [+(cLng - dLng).toFixed(6), +(cLat - dLat).toFixed(6)]
    ]];
  }

  window.generateDemoCadastralGeoJSON = function (scheduleRows) {
    const features = [];
    const byVillage = new Map();

    for (const row of scheduleRows) {
      if (!byVillage.has(row.village)) byVillage.set(row.village, []);
      byVillage.get(row.village).push(row);
    }

    for (const [village, rows] of byVillage.entries()) {
      // Use real Bhuvan-aligned polygons for Srungavruksham and Goraganamudi when available
      if (village === "Srungavruksham" && window.SRUNGAVRUKSHAM_GEOJSON) {
        features.push(...window.SRUNGAVRUKSHAM_GEOJSON.features);
        continue;
      }
      if (village === "Goraganamudi" && window.GORAGANAMUDI_GEOJSON) {
        features.push(...window.GORAGANAMUDI_GEOJSON.features);
        continue;
      }
      if (village === "Vissakoderu" && window.VISSAKODERU_GEOJSON) {
        features.push(...window.VISSAKODERU_GEOJSON.features);
        continue;
      }
      if (village === "China Amiram" && window.CHINA_AMIRAM_GEOJSON) {
        features.push(...window.CHINA_AMIRAM_GEOJSON.features);
        continue;
      }
      if (village === "Peda Amiram" && window.PEDA_AMIRAM_GEOJSON) {
        features.push(...window.PEDA_AMIRAM_GEOJSON.features);
        continue;
      }
      if (village === "Vempadu" && window.VEMPADU_GEOJSON) {
        features.push(...window.VEMPADU_GEOJSON.features);
        continue;
      }
      if (village === "Jakkaram" && window.JAKKARAM_GEOJSON) {
        features.push(...window.JAKKARAM_GEOJSON.features);
        continue;
      }
      if (village === "Kopalle" && window.KOPALLE_GEOJSON) {
        features.push(...window.KOPALLE_GEOJSON.features);
        continue;
      }
      if (village === "Kolanapalli" && window.KOLANAPALLI_GEOJSON) {
        features.push(...window.KOLANAPALLI_GEOJSON.features);
        continue;
      }
      if (village === "Taderu" && window.TADERU_GEOJSON) {
        features.push(...window.TADERU_GEOJSON.features);
        continue;
      }
      if (village === "Rayalam" && window.RAYALAM_GEOJSON) {
        features.push(...window.RAYALAM_GEOJSON.features);
        continue;
      }
      if (village === "Gunupudi" && window.GUNUPUDI_GEOJSON) {
        features.push(...window.GUNUPUDI_GEOJSON.features);
        continue;
      }
      if (village === "Veeravasaram" && window.VEERAVASARAM_GEOJSON) {
        features.push(...window.VEERAVASARAM_GEOJSON.features);
        continue;
      }
      if (village === "Ajjamuru" && window.AJJAMURU_GEOJSON) {
        features.push(...window.AJJAMURU_GEOJSON.features);
        continue;
      }
      if (village === "Pedapuleru" && window.PEDAPULERU_GEOJSON) {
        features.push(...window.PEDAPULERU_GEOJSON.features);
        continue;
      }
      if (village === "Chinapulleru" && window.CHINAPULLERU_GEOJSON) {
        features.push(...window.CHINAPULLERU_GEOJSON.features);
        continue;
      }
      if (village === "Seesali" && window.SEESALI_GEOJSON) {
        features.push(...window.SEESALI_GEOJSON.features);
        continue;
      }
      if (village === "Pennada Agraharam" && window.PENNADA_AGRAHARAM_GEOJSON) {
        features.push(...window.PENNADA_AGRAHARAM_GEOJSON.features);
        continue;
      }
      if (village === "Bhimavaram" && window.BHIMAVARAM_GEOJSON) {
        features.push(...window.BHIMAVARAM_GEOJSON.features);
        continue;
      }
      if (village === "Cherukawada" && window.CHERUKAWADA_GEOJSON) {
        features.push(...window.CHERUKAWADA_GEOJSON.features);
        continue;
      }

      const center = window.VILLAGE_COORDS[village] || { lat: 16.5449, lng: 81.5212 };

      // Acquired plots from GO
      rows.forEach((row, idx) => {
        features.push({
          type: "Feature",
          properties: {
            survey_no: row.surveyNo,
            sub_division: idx % 4 === 0 ? "1" : "Part",
            village: row.village,
            taluk: row.taluk,
            area_ha: row.areaHa,
            land_type: row.landType,
            land_nature: row.landNature,
            is_demo: true
          },
          geometry: {
            type: "Polygon",
            coordinates: approxRectPolygon(center.lat, center.lng, row.areaHa, idx)
          }
        });
      });

      // Add 4 adjacent non-acquired cadastral plots per village for visual contrast
      for (let j = 0; j < 4; j++) {
        const nonAcqSurvey = String(900 + j + 1);
        features.push({
          type: "Feature",
          properties: {
            survey_no: nonAcqSurvey,
            sub_division: "Full",
            village: village,
            taluk: center.taluk || "",
            area_ha: 0.45,
            is_demo: true
          },
          geometry: {
            type: "Polygon",
            coordinates: approxRectPolygon(center.lat, center.lng, 0.45, rows.length + j)
          }
        });
      }
    }

    return {
      type: "FeatureCollection",
      name: "NH165_Demo_Cadastral_Parcels",
      features
    };
  };
})();
