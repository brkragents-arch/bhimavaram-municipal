/**
 * Export Utilities: KML (for Google Earth / Google My Maps) & GeoJSON
 */

(function () {
  function escapeXml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function ringToKmlCoords(ring) {
    return ring.map((pt) => `${pt[0]},${pt[1]},0`).join(" ");
  }

  function geometryToKml(geometry) {
    if (!geometry) return "";
    if (geometry.type === "Polygon") {
      const outer = geometry.coordinates[0] || [];
      const inners = geometry.coordinates.slice(1);
      return `
        <Polygon>
          <outerBoundaryIs><LinearRing><coordinates>${ringToKmlCoords(outer)}</coordinates></LinearRing></outerBoundaryIs>
          ${inners.map((r) => `<innerBoundaryIs><LinearRing><coordinates>${ringToKmlCoords(r)}</coordinates></LinearRing></innerBoundaryIs>`).join("")}
        </Polygon>`;
    }
    if (geometry.type === "MultiPolygon") {
      const polys = geometry.coordinates.map((poly) =>
        geometryToKml({ type: "Polygon", coordinates: poly })
      );
      return `<MultiGeometry>${polys.join("")}</MultiGeometry>`;
    }
    if (geometry.type === "LineString") {
      return `<LineString><tessellate>1</tessellate><coordinates>${ringToKmlCoords(geometry.coordinates || [])}</coordinates></LineString>`;
    }
    if (geometry.type === "Point") {
      const pt = geometry.coordinates || [0, 0];
      return `<Point><coordinates>${pt[0]},${pt[1]},0</coordinates></Point>`;
    }
    return "";
  }

  function triggerDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  window.exportAcquiredAsGeoJSON = function (acquiredFeatures, filename = "NH165_Acquired_Plots.geojson") {
    const fc = {
      type: "FeatureCollection",
      name: "NH165_Land_Acquisition_SO_5883E",
      metadata: window.GO_METADATA,
      features: acquiredFeatures
    };
    triggerDownload(filename, JSON.stringify(fc, null, 2), "application/geo+json");
  };

  window.exportAcquiredAsKML = function (acquiredFeatures, filename = "NH165_Acquired_Plots.kml") {
    const meta = window.GO_METADATA;
    const placemarks = acquiredFeatures.map((f) => {
      const p = f.properties || {};
      const go = p._goMatch || {};
      const surveyNo = go.surveyNo || p.survey_no || "N/A";
      const village = go.village || p.village || "N/A";
      const taluk = go.taluk || p.taluk || "N/A";
      const areaHa = go.areaHa ?? p.area_ha ?? "N/A";
      const classification = go.landType ? `${go.landType} — ${go.landNature}` : "N/A";
      const subDiv = p.sub_division || "—";

      const desc = `
        <b>GO Reference:</b> ${escapeXml(meta.goReference)} (${escapeXml(meta.soNumber)})<br/>
        <b>Taluk:</b> ${escapeXml(taluk)}<br/>
        <b>Village:</b> ${escapeXml(village)}<br/>
        <b>Survey / RS No.:</b> ${escapeXml(surveyNo)}<br/>
        <b>Sub-division:</b> ${escapeXml(subDiv)}<br/>
        <b>Acquired Extent:</b> ${escapeXml(areaHa)} Ha<br/>
        <b>Classification:</b> ${escapeXml(classification)}
      `.trim();

      return `
    <Placemark>
      <name>RS ${escapeXml(surveyNo)} (${escapeXml(village)})</name>
      <description><![CDATA[${desc}]]></description>
      <styleUrl>#acquiredPlotStyle</styleUrl>
      <ExtendedData>
        <Data name="GO_Reference"><value>${escapeXml(meta.goReference)}</value></Data>
        <Data name="Taluk"><value>${escapeXml(taluk)}</value></Data>
        <Data name="Village"><value>${escapeXml(village)}</value></Data>
        <Data name="Survey_No"><value>${escapeXml(surveyNo)}</value></Data>
        <Data name="Sub_Division"><value>${escapeXml(subDiv)}</value></Data>
        <Data name="Extent_Ha"><value>${escapeXml(areaHa)}</value></Data>
        <Data name="Classification"><value>${escapeXml(classification)}</value></Data>
      </ExtendedData>
      ${geometryToKml(f.geometry)}
    </Placemark>`;
    });

    // KML ABGR color: 660000ff = ~40% opaque red fill; ff0000ff = solid red border
    const kml = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${escapeXml(meta.soNumber)} - NH-165 Land Acquisition</name>
    <description>${escapeXml(meta.goReference)} | ${escapeXml(meta.highway)}</description>
    <Style id="acquiredPlotStyle">
      <LineStyle>
        <color>ff0000ff</color>
        <width>2.5</width>
      </LineStyle>
      <PolyStyle>
        <color>660000ff</color>
        <fill>1</fill>
        <outline>1</outline>
      </PolyStyle>
    </Style>
    ${placemarks.join("\n")}
  </Document>
</kml>`;

    triggerDownload(filename, kml, "application/vnd.google-earth.kml+xml");
  };

  window.exportRoadLayerAsGeoJSON = function (roadGeoJSON, filename = "NH165_4Lane_Road_Layer.geojson") {
    if (!roadGeoJSON || !roadGeoJSON.features) return;
    triggerDownload(filename, JSON.stringify(roadGeoJSON, null, 2), "application/geo+json");
  };

  window.exportRoadLayerAsKML = function (roadGeoJSON, filename = "NH165_4Lane_Road_Layer.kml") {
    if (!roadGeoJSON || !roadGeoJSON.features) return;
    const meta = roadGeoJSON.metadata || {};

    const styleMap = {
      row_corridor: "#rowCorridorStyle",
      roadway_formation: "#formationStyle",
      formation_earthen: "#formationStyle",
      paved_shoulder_lhs: "#formationStyle",
      paved_shoulder_rhs: "#formationStyle",
      carriageway_wb: "#carriagewayStyle",
      carriageway_eb: "#carriagewayStyle",
      carriageway_lhs: "#carriagewayStyle",
      carriageway_rhs: "#carriagewayStyle",
      median: "#medianStyle",
      central_median: "#medianStyle",
      edge_line_lhs: "#laneDividerStyle",
      edge_line_rhs: "#laneDividerStyle",
      lane_divider_wb: "#laneDividerStyle",
      lane_divider_eb: "#laneDividerStyle",
      lane_divider_lhs: "#laneDividerStyle",
      lane_divider_rhs: "#laneDividerStyle",
      centerline: "#centerlineStyle",
      km_marker: "#kmMarkerStyle",
      chainage_marker: "#kmMarkerStyle"
    };

    const placemarks = roadGeoJSON.features.map((f) => {
      const p = f.properties || {};
      const ltype = p.layer_type || "road";
      const name = p.name || p.label || `${p.highway || "NH-165"} (${ltype})`;
      const styleUrl = styleMap[ltype] || "#carriagewayStyle";
      const desc = `
        <b>Highway:</b> ${escapeXml(p.highway || "NH-165")}<br/>
        <b>Segment:</b> ${escapeXml(p.segment || "")}<br/>
        <b>Component:</b> ${escapeXml(ltype)}<br/>
        <b>Configuration:</b> ${escapeXml(p.configuration || "4-Lane Divided (2+2)")}<br/>
        <b>Design Standard:</b> ${escapeXml(p.design_standard || "IRC:SP:84-2019")}<br/>
        <b>ROW Width:</b> ${escapeXml(p.row_width_m ?? 45)} m<br/>
        <b>Length:</b> ${escapeXml(p.length_km ?? "—")} km
      `.trim();

      return `
    <Placemark>
      <name>${escapeXml(name)}</name>
      <description><![CDATA[${desc}]]></description>
      <styleUrl>${styleUrl}</styleUrl>
      ${geometryToKml(f.geometry)}
    </Placemark>`;
    });

    const kml = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${escapeXml(meta.title || "NH-165 Proposed 4-Lane Highway GIS Layer")}</name>
    <description>${escapeXml(meta.standard || "IRC:SP:84-2019")} | ${escapeXml(meta.goReference || "")}</description>
    <Style id="rowCorridorStyle">
      <LineStyle><color>e60677d9</color><width>2</width></LineStyle>
      <PolyStyle><color>330b9ef5</color><fill>1</fill><outline>1</outline></PolyStyle>
    </Style>
    <Style id="formationStyle">
      <LineStyle><color>e6fcfaf8</color><width>1.5</width></LineStyle>
      <PolyStyle><color>b32a170f</color><fill>1</fill><outline>1</outline></PolyStyle>
    </Style>
    <Style id="carriagewayStyle">
      <LineStyle><color>cce0e8f0</color><width>1</width></LineStyle>
      <PolyStyle><color>e6554133</color><fill>1</fill><outline>1</outline></PolyStyle>
    </Style>
    <Style id="medianStyle">
      <LineStyle><color>ff15ccfa</color><width>1.5</width></LineStyle>
      <PolyStyle><color>e681b910</color><fill>1</fill><outline>1</outline></PolyStyle>
    </Style>
    <Style id="laneDividerStyle">
      <LineStyle><color>e6ffffff</color><width>1.5</width></LineStyle>
    </Style>
    <Style id="centerlineStyle">
      <LineStyle><color>e647e0fd</color><width>2</width></LineStyle>
    </Style>
    <Style id="kmMarkerStyle">
      <IconStyle><scale>0.7</scale></IconStyle>
    </Style>
    ${placemarks.join("\n")}
  </Document>
</kml>`;

    triggerDownload(filename, kml, "application/vnd.google-earth.kml+xml");
  };
})();
