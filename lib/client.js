window.__ModuleLoader__.load({
	id: "dsh-aoci-panel",
	factory: (require) => {
		var module = { exports: {} };
		let react = require("react");

		const CSS = [
			".aoci-panel{display:flex;flex-direction:column;min-height:100%;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.5}",
			".aoci-head{display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);flex-wrap:wrap;position:sticky;top:0;background:var(--dsw-alias-bg-base);z-index:2}",
			".aoci-title{font-weight:600;font-size:13px}",
			".aoci-spacer{flex:1}",
			".aoci-body{padding:12px 14px 168px;display:flex;flex-direction:column;gap:10px}",
			".aoci-card{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:8px;padding:10px 12px}",
			".aoci-card>h4{margin:0 0 8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);font-weight:600}",
			".aoci-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px 12px}",
			".aoci-kv{display:flex;flex-direction:column;gap:1px;min-width:0}",
			".aoci-kv-row{display:flex;gap:6px;align-items:baseline;min-width:0}",
			".aoci-kv-row>.aoci-k{flex:0 0 96px}",
			".aoci-k{color:var(--dsw-alias-label-secondary);font-size:11px}",
			".aoci-v{word-break:break-all;font-variant-numeric:tabular-nums;font-size:12px}",
			".aoci-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}",
			".aoci-chip{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:1px 8px;font-size:11px;background:var(--dsw-alias-bg-layer-2)}",
			".aoci-chip.ok{color:var(--dsw-alias-state-success-primary);border-color:currentColor}",
			".aoci-chip.bad{color:var(--dsw-alias-state-error-primary);border-color:currentColor}",
			".aoci-chip.warn{color:var(--dsw-alias-state-warn-primary);border-color:currentColor}",
			".aoci-btn{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:inherit;border-radius:6px;padding:3px 10px;font-size:12px;cursor:pointer}",
			".aoci-btn:hover{border-color:var(--dsw-alias-brand-primary)}",
			".aoci-card a.aoci-btn{display:inline-flex;align-items:center;text-decoration:none;color:inherit}",
			".aoci-btn:disabled{opacity:.5;cursor:default}",
			".aoci-btn.primary{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-inverse,#fff);border-color:transparent}",
			".aoci-input,.aoci-select{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:inherit;border-radius:6px;padding:3px 8px;font-size:12px;max-width:100%}",
			".aoci-inline-input{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:inherit;border-radius:6px;padding:3px 8px;font-size:12px;min-width:0;flex:1 1 180px}",
			".aoci-list{display:flex;flex-direction:column;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;overflow:hidden;max-height:380px;overflow-y:auto}",
			".aoci-item{display:flex;gap:8px;padding:5px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);cursor:pointer;align-items:baseline}",
			".aoci-item:last-child{border-bottom:none}",
			".aoci-item:hover{background:var(--dsw-alias-bg-layer-2)}",
			".aoci-item.sel{background:var(--dsw-alias-bg-layer-2);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}",
			".aoci-name{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;white-space:nowrap}",
			".aoci-tag{font-family:ui-monospace,monospace;font-size:11px;color:var(--dsw-alias-brand-primary)}",
			".aoci-f{color:var(--dsw-alias-label-secondary);font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0}",
			".aoci-detail{display:flex;flex-direction:column;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--dsw-alias-border-l1)}",
			".aoci-field{display:flex;gap:8px;align-items:baseline}",
			".aoci-field>b{flex:0 0 18px;color:var(--dsw-alias-brand-primary);font-family:ui-monospace,monospace;font-size:12px}",
			".aoci-field>span{flex:1;min-width:0;white-space:pre-wrap;word-break:break-word}",
			".aoci-empty{color:var(--dsw-alias-label-secondary);padding:16px;text-align:center}",
			".aoci-banner{border:1px solid var(--dsw-alias-state-warn-primary);color:var(--dsw-alias-state-warn-primary);border-radius:8px;padding:7px 10px;font-size:12px}",
			".aoci-banner.bad{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}",
			".aoci-banner.ok{border-color:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-state-success-primary)}",
			".aoci-code{font-family:ui-monospace,monospace;font-size:11px;white-space:pre-wrap;word-break:break-all}",
			".aoci-intro{color:var(--dsw-alias-label-secondary);font-size:12px;margin:0 0 10px;white-space:pre-wrap}",
			".aoci-checks{display:flex;flex-direction:column;gap:4px;margin-bottom:10px}",
			".aoci-check{display:flex;align-items:baseline;gap:6px;font-size:12px}",
			".aoci-check>.aoci-dot{flex:0 0 auto;font-weight:600}",
			".aoci-check.ok>.aoci-dot{color:var(--dsw-alias-state-success-primary)}",
			".aoci-check.bad>.aoci-dot{color:var(--dsw-alias-state-error-primary)}",
			".aoci-check.warn>.aoci-dot{color:var(--dsw-alias-state-warn-primary)}",
			".aoci-check.info>.aoci-dot{color:#7aa2f7}",
			".aoci-check .aoci-v{word-break:break-all}",
			".aoci-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px 14px;margin-bottom:10px}",
			".aoci-opt{display:flex;flex-direction:column;gap:3px;font-size:12px;min-width:0}",
			".aoci-opt>span{color:var(--dsw-alias-label-secondary);font-size:11px}",
			".aoci-opt-check{flex-direction:row;align-items:center;gap:6px;flex-wrap:wrap}",
			".aoci-pre{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;white-space:pre-wrap;word-break:break-all;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);border-radius:6px;padding:8px 10px;max-height:220px;overflow:auto;margin:4px 0 8px}",
			".aoci-step{border:1px solid var(--dsw-alias-border-l1);border-radius:6px;padding:6px 10px;margin-bottom:6px}",
			".aoci-step .aoci-bad{color:var(--dsw-alias-state-error-primary);font-size:12px;white-space:pre-wrap;word-break:break-word}",
			".aoci-guide-list{margin:6px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:4px;font-size:12px}",
			".aoci-guide-list li{margin:0}",
			".aoci-promptbox{display:flex;gap:6px;align-items:flex-start;margin-top:8px}",
			".aoci-promptbox .aoci-input{flex:1}",
			".aoci-sec{margin:10px 0 4px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);font-weight:600}",
			".aoci-toolbar{display:flex;align-items:center;gap:6px;flex-wrap:wrap}",
			".aoci-subbar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px}",
			".aoci-tabs{display:inline-flex;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;overflow:hidden}",
			".aoci-tab{border:none;background:transparent;color:inherit;padding:4px 12px;font-size:12px;cursor:pointer}",
			".aoci-tab.active{background:var(--dsw-alias-bg-layer-2);font-weight:600;box-shadow:inset 0 -2px 0 var(--dsw-alias-brand-primary)}",
			".aoci-overview-list{display:flex;flex-direction:column;gap:8px}",
			".aoci-overview-row{border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:6px;cursor:pointer}",
			".aoci-overview-row:hover{background:var(--dsw-alias-bg-layer-2)}",
			".aoci-overview-row.sel{box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}",
			".aoci-bad{color:var(--dsw-alias-state-error-primary)}",
			".aoci-warn{color:var(--dsw-alias-state-warn-primary)}",
			".aoci-ok{color:var(--dsw-alias-state-success-primary)}",
			".aoci-timeline{display:flex;flex-direction:column;gap:2px;font-size:11px;font-family:ui-monospace,monospace}",
			".aoci-collapse-btn{border:none;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;font-size:11px;padding:0 4px}",
			".aoci-mini{font-size:11px;color:var(--dsw-alias-label-secondary)}",
			".aoci-prompt-card{border:1px solid var(--dsw-alias-border-l1);border-radius:6px;padding:6px 8px;margin-bottom:6px;display:flex;flex-direction:column;gap:4px}",
			".aoci-scroll{overflow:auto;max-height:320px}",
			".aoci-cog-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:10px}",
			".aoci-cog-card{border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:3px;min-width:0}",
			".aoci-cog-card .v{font-size:17px;font-weight:600;line-height:1.15;word-break:break-word}",
			".aoci-cog-card .l{font-size:11px;color:var(--dsw-alias-label-secondary);line-height:1.35}",
			".aoci-cog-sub{display:inline-flex;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;overflow:hidden;margin-bottom:8px;flex-wrap:wrap}",
			".aoci-cog-sub button{border:none;background:transparent;color:inherit;padding:4px 10px;font-size:12px;cursor:pointer}",
			".aoci-cog-sub button.active{background:var(--dsw-alias-bg-layer-2);font-weight:600;box-shadow:inset 0 -2px 0 var(--dsw-alias-brand-primary)}",
			".aoci-cog-row{border:1px solid var(--dsw-alias-border-l1);border-radius:6px;padding:6px 8px;margin-bottom:6px;display:flex;flex-direction:column;gap:3px}",
			".aoci-cog-row .h{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px}",
			".aoci-cog-row .f{font-size:12px;line-height:1.45;word-break:break-word}",
			".aoci-cog-bar{height:5px;border-radius:3px;background:var(--dsw-alias-bg-layer-2);overflow:hidden;flex:1;min-width:40px}",
			".aoci-cog-bar i{display:block;height:100%;background:var(--dsw-alias-brand-primary)}",
			".aoci-cog-scroll{max-height:520px;overflow:auto;padding-right:4px}",
			".aoci-cog-dir{font-family:ui-monospace,monospace;font-size:11px;word-break:break-all}",
			".aoci-cog-table{display:flex;flex-direction:column;gap:4px;font-size:12px}",
			".aoci-cog-trow{display:flex;gap:8px;align-items:baseline;border-bottom:1px dashed var(--dsw-alias-border-l1);padding:4px 0}",
			".aoci-asset-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}",
			".aoci-asset-tab{border:1px solid var(--dsw-alias-border-l1);background:transparent;color:inherit;border-radius:6px;padding:4px 10px;font-size:12px;cursor:pointer}",
			".aoci-asset-tab.active{background:var(--dsw-alias-bg-layer-2);font-weight:600;box-shadow:inset 0 -2px 0 var(--dsw-alias-brand-primary)}",
			".aoci-asset-meta{display:flex;gap:12px;flex-wrap:wrap;align-items:baseline;font-size:12px;color:var(--dsw-alias-label-secondary);margin:2px 0 8px}",
			".aoci-asset-editor{width:100%;min-height:380px;box-sizing:border-box;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.55;padding:10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:inherit;resize:vertical;white-space:pre;tab-size:2}",
			".aoci-asset-ok{font-size:12px;color:var(--dsw-alias-state-success-primary);margin:2px 0 6px;word-break:break-word}",
			".aoci-asset-bad{font-size:12px;color:var(--dsw-alias-state-error-primary);margin:2px 0 6px;word-break:break-word}",
			".aoci-cog-chart{display:flex;align-items:flex-end;gap:2px;height:120px;padding:6px 4px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);margin:6px 0 4px;overflow-x:auto}",
			".aoci-cog-chart-col{flex:1 0 6px;min-width:6px;height:100%;display:flex;align-items:flex-end}",
			".aoci-cog-chart-col i{display:block;width:100%;background:var(--dsw-alias-brand-primary);border-radius:2px 2px 0 0;opacity:.85}",
			".aoci-cog-chart-col:hover i{opacity:1}",
			".aoci-viz{display:flex;flex-direction:column;gap:10px;padding:12px 14px;max-width:1120px}",
			".aoci-viz-head{display:flex;align-items:flex-start;gap:10px;flex-wrap:wrap}",
			".aoci-viz-head h3{margin:0;font-size:14px}",
			".aoci-viz-sub{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:2px}",
			".aoci-viz-kpis{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}",
			".aoci-viz-kpi{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);border-radius:8px;padding:8px 10px;min-width:0}",
			".aoci-viz-kpi .k{font-size:11px;color:var(--dsw-alias-label-secondary)}",
			".aoci-viz-kpi .v{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.25}",
			".aoci-viz-kpi .d{font-size:11px;color:var(--dsw-alias-label-secondary);word-break:break-word}",
			".aoci-viz-stack{display:flex;height:10px;border-radius:999px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);margin:8px 0 6px}",
			".aoci-viz-stack i{display:block;height:100%}",
			".aoci-viz-stack i.ok{background:var(--dsw-alias-state-success-primary)}",
			".aoci-viz-stack i.warn{background:var(--dsw-alias-state-warn-primary)}",
			".aoci-viz-stack i.muted{background:var(--dsw-alias-border-l2)}",
			".aoci-viz-main{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:10px;align-items:start}",
			".aoci-viz-bars{display:flex;flex-direction:column;gap:5px}",
			".aoci-viz-bar{display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer}",
			".aoci-viz-bar:hover{opacity:.85}",
			".aoci-viz-bar .name{flex:0 0 150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
			".aoci-viz-bar .track{flex:1;height:8px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);overflow:hidden;min-width:40px}",
			".aoci-viz-bar .track i{display:block;height:100%;background:var(--dsw-alias-brand-primary);border-radius:4px}",
			".aoci-viz-bar .track i.warn{background:var(--dsw-alias-state-warn-primary)}",
			".aoci-viz-bar .track i.bad{background:var(--dsw-alias-state-error-primary)}",
			".aoci-viz-bar .num{flex:0 0 64px;text-align:right;font-variant-numeric:tabular-nums}",
			".aoci-viz-table{display:flex;flex-direction:column;gap:2px;font-size:12px}",
			".aoci-viz-tr{display:grid;grid-template-columns:minmax(150px,1.6fr) 96px 60px 56px 56px 84px;gap:8px;align-items:center;padding:5px 6px;border-radius:6px;border-bottom:1px dashed var(--dsw-alias-border-l1);cursor:pointer}",
			".aoci-viz-tr.head{color:var(--dsw-alias-label-secondary);font-size:11px;cursor:default;border-bottom:1px solid var(--dsw-alias-border-l1)}",
			".aoci-viz-tr:hover:not(.head){background:var(--dsw-alias-bg-layer-2)}",
			".aoci-viz-tr.sel{background:var(--dsw-alias-bg-layer-2);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}",
			".aoci-viz-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;gap:6px;align-items:center}",
			".aoci-viz-path{font-size:11px;color:var(--dsw-alias-label-secondary);word-break:break-all}",
			".aoci-viz-num{text-align:right;font-variant-numeric:tabular-nums}",
			".aoci-viz-issues{display:flex;flex-direction:column;gap:2px;font-size:12px}",
			".aoci-viz-issue{display:flex;gap:8px;align-items:baseline;padding:4px 0;border-bottom:1px dashed var(--dsw-alias-border-l1);min-width:0}",
			".aoci-viz-issue .t{flex:0 0 auto;font-weight:600}",
			".aoci-viz-issue .r{color:var(--dsw-alias-label-secondary);word-break:break-word;min-width:0}",
			".aoci-viz-detail{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;align-items:start}",
			".aoci-viz-spark{width:100%;height:56px;display:block;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);margin:6px 0 2px}",
			".aoci-viz-note{font-size:11px;color:var(--dsw-alias-label-secondary);line-height:1.5}",
			".aoci-viz-empty{padding:24px 8px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:12px}",
			".aoci-pf{margin:12px 0}",
			".aoci-pf-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0}",
			".aoci-pf-area{width:100%;min-height:150px;box-sizing:border-box;padding:10px 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:12px;line-height:1.6;resize:vertical}",
			".aoci-pf-area:focus{outline:none;border-color:var(--dsw-alias-brand-primary)}",
			".aoci-pf-counts{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 4px}",
			".aoci-pf-chip{font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}",
			".aoci-pf-chip.bad{color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary)}",
			".aoci-pf-chip.ok{color:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-state-success-primary)}",
			".aoci-pf-table{width:100%;border-collapse:collapse;font-size:12px;margin-top:6px}",
			".aoci-pf-table th,.aoci-pf-table td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:top}",
			".aoci-pf-table th{color:var(--dsw-alias-label-secondary);font-weight:500;font-size:11px}",
			".aoci-pf-sev{font-size:11px;white-space:nowrap}",
			".aoci-pf-sev.err{color:var(--dsw-alias-state-error-primary)}",
			".aoci-pf-sev.warn{color:var(--dsw-alias-state-warn-primary)}",
			".aoci-pf-rule{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:11px;color:var(--dsw-alias-label-secondary)}",
			".aoci-pf-actions{margin:8px 0 0;padding-left:18px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.7}",
			/* ---- v0.11.0 重构：侧边导航 + 图表 ---- */
			".aoci-shell{display:flex;min-height:100%;align-items:stretch;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.5}",
			".aoci-main{flex:1;min-width:0;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base)}",
			".aoci-side{flex:0 0 176px;box-sizing:border-box;padding:14px 10px;border-right:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);display:flex;flex-direction:column;gap:2px;position:sticky;top:0;align-self:flex-start;max-height:100vh;overflow:auto}",
			".aoci-side-brand{display:flex;align-items:center;gap:6px;padding:0 8px 10px;font-weight:650;font-size:13px}",
			".aoci-side-brand .ver{margin-left:auto;font-size:10px;font-weight:500;color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:0 6px;line-height:16px}",
			".aoci-side-brand .ver.new{color:var(--dsw-alias-state-warn-primary);border-color:currentColor;cursor:pointer}",
			".aoci-nav{display:flex;flex-direction:column;gap:1px}",
			".aoci-nav-item{display:flex;align-items:center;gap:8px;width:100%;text-align:left;border:none;background:transparent;color:var(--dsw-alias-label-secondary);padding:7px 10px;border-radius:7px;font-size:12.5px;cursor:pointer}",
			".aoci-nav-item:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}",
			".aoci-nav-item.active{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-weight:600;box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}",
			".aoci-nav-item .ico{flex:0 0 16px;text-align:center;font-size:12px;opacity:.85}",
			".aoci-nav-sec{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);padding:12px 10px 4px}",
			".aoci-main{flex:1;min-width:0;display:flex;flex-direction:column}",
			".aoci-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 16px;border-bottom:1px solid var(--dsw-alias-border-l1);position:sticky;top:0;background:var(--dsw-alias-bg-base);z-index:2}",
			".aoci-top-title{font-weight:650;font-size:14px}",
			".aoci-top-sub{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:1px}",
			".aoci-content{display:flex;flex-direction:column;gap:12px;padding:14px 16px 140px;max-width:1180px;width:100%;box-sizing:border-box}",
			".aoci-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(138px,1fr));gap:10px}",
			".aoci-kpi{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:10px 12px;min-width:0}",
			".aoci-kpi .k{font-size:11px;color:var(--dsw-alias-label-secondary)}",
			".aoci-kpi .v{font-size:22px;font-weight:650;font-variant-numeric:tabular-nums;line-height:1.25;word-break:break-word}",
			".aoci-kpi .d{font-size:11px;color:var(--dsw-alias-label-secondary);word-break:break-word}",
			".aoci-charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;align-items:stretch}",
			".aoci-chart{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}",
			".aoci-chart-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}",
			".aoci-chart-h b{font-size:12px;font-weight:600}",
			".aoci-chart-h span{font-size:11px;color:var(--dsw-alias-label-secondary)}",
			".aoci-donut{display:flex;gap:16px;align-items:center;flex-wrap:wrap}",
			".aoci-donut-svg{flex:0 0 auto}",
			".aoci-legend{display:flex;flex-direction:column;gap:5px;font-size:11.5px;min-width:110px;flex:1}",
			".aoci-legend>div{display:flex;align-items:center;gap:6px}",
			".aoci-legend i,.aoci-legend-row i{width:8px;height:8px;border-radius:2px;flex:0 0 auto;background:var(--dsw-alias-border-l2)}",
			".aoci-legend i.ok,.aoci-legend-row i.ok{background:var(--dsw-alias-state-success-primary)}",
			".aoci-legend i.warn,.aoci-legend-row i.warn{background:var(--dsw-alias-state-warn-primary)}",
			".aoci-legend i.bad,.aoci-legend-row i.bad{background:var(--dsw-alias-state-error-primary)}",
			".aoci-legend .n{margin-left:auto;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}",
			".aoci-legend-row{display:flex;gap:12px;flex-wrap:wrap;font-size:11px;color:var(--dsw-alias-label-secondary)}",
			".aoci-legend-row>span{display:inline-flex;align-items:center;gap:5px}",
			".aoci-bars2{display:flex;flex-direction:column;gap:6px}",
			".aoci-bar2{display:grid;grid-template-columns:minmax(76px,1fr) 2.1fr 46px;gap:8px;align-items:center;font-size:11.5px;border-radius:6px}",
			".aoci-bar2.click{cursor:pointer}",
			".aoci-bar2.click:hover{background:var(--dsw-alias-bg-layer-2)}",
			".aoci-bar2 .lb{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
			".aoci-bar2 .tr{height:7px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);overflow:hidden;min-width:30px}",
			".aoci-bar2 .tr i{display:block;height:100%;border-radius:4px;background:var(--dsw-alias-brand-primary)}",
			".aoci-bar2 .tr i.ok{background:var(--dsw-alias-state-success-primary)}",
			".aoci-bar2 .tr i.warn{background:var(--dsw-alias-state-warn-primary)}",
			".aoci-bar2 .tr i.bad{background:var(--dsw-alias-state-error-primary)}",
			".aoci-bar2 .vv{text-align:right;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary)}",
			".aoci-stack{display:flex;height:9px;border-radius:999px;overflow:hidden;background:var(--dsw-alias-bg-layer-2)}",
			".aoci-stack i{display:block;height:100%}",
			".aoci-stack i.ok{background:var(--dsw-alias-state-success-primary)}",
			".aoci-stack i.warn{background:var(--dsw-alias-state-warn-primary)}",
			".aoci-stack i.bad{background:var(--dsw-alias-state-error-primary)}",
			".aoci-stack i.muted{background:var(--dsw-alias-border-l2)}",
			".aoci-spark{width:100%;height:52px;display:block;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);margin-top:4px}",
			".aoci-ring{display:flex;flex-direction:column;align-items:center;gap:3px}",
			".aoci-ring-l{font-size:11px;color:var(--dsw-alias-label-secondary)}",
			".aoci-table2{display:flex;flex-direction:column;font-size:12px}",
			".aoci-tr2{display:grid;grid-template-columns:minmax(150px,1.5fr) 96px 62px 62px 52px 76px;gap:8px;align-items:center;padding:7px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);border-radius:6px}",
			".aoci-tr2.head{cursor:default;color:var(--dsw-alias-label-secondary);font-size:11px}",
			".aoci-tr2:not(.head){cursor:pointer}",
			".aoci-tr2:not(.head):hover{background:var(--dsw-alias-bg-layer-2)}",
			".aoci-tr2.sel{background:var(--dsw-alias-bg-layer-2);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}",
			".aoci-emptybox{border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;padding:22px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:12px}",

		].join("\n");


		function fmt(n) {
			const value = Number(n);
			if (!isFinite(value)) return "-";
			return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
		}

		function shortHash(value) {
			const s = String(value || "");
			return s.length > 16 ? s.slice(0, 16) + "…" : s;
		}

		function stamp(ms) {
			if (!ms) return "";
			try {
				return new Date(Number(ms)).toLocaleTimeString("zh-CN", { hour12: false });
			} catch (error) {
				return "";
			}
		}

		function stampFull(ms) {
			if (!ms) return "-";
			try {
				return new Date(Number(ms)).toLocaleString("zh-CN", { hour12: false });
			} catch (error) {
				return "-";
			}
		}

		function isoShort(value) {
			const s = String(value || "");
			if (!s) return "-";
			return s.replace("T", " ").replace(/\.\d+Z?$/, "");
		}

		/** 字节数人读格式（认知视图的资产清单用）。 */
		function bytes(n) {
			const value = Number(n);
			if (n === null || n === undefined || !isFinite(value)) return "—";
			if (value < 1024) return value + " B";
			if (value < 1024 * 1024) return (value / 1024).toFixed(1) + " KB";
			return (value / (1024 * 1024)).toFixed(1) + " MB";
		}

		/** git 的 iso-strict 时间戳压成「YYYY-MM-DD HH:mm」便于扫读。 */
		function isoMinute(value) {
			const text = String(value || "");
			if (!text) return "-";
			return text.replace("T", " ").slice(0, 16);
		}

		/** 同名同源只读端点调用；空参数不上送。 */
		function api(path, params) {
			const url = new URL(path, window.location.origin);
			const source = params || {};
			for (const key of Object.keys(source)) {
				const value = source[key];
				if (value === undefined || value === null || value === "") continue;
				url.searchParams.set(key, String(value));
			}
			return fetch(url.toString(), { headers: { accept: "application/json" } })
				.then((response) => response.json());
		}

		/**
		 * 端点 POST：宿主半为旧版时路径不存在，webServer 会回退到 SPA 的
		 * index.html（HTML 不是 JSON），把这种情况翻译成可行动的提示。
		 * 宿主半与本浏览器半随包同版发布，改端点或请求形状必须两端同步并同步 README。
		 */
		function postApi(path, payload) {
			return fetch(path, {
				method: "POST",
				headers: { "content-type": "application/json", accept: "application/json" },
				body: JSON.stringify(payload || {}),
			})
				.then((response) =>
					response.json().catch(() => ({
						error: "端点不可用：当前宿主半是旧版，请重启 DSH 加载新版 lib/index.js 后再试",
					})));
		}

		function fetchInstall(params) {
			const url = new URL("/aoci-panel/install", window.location.origin);
			const source = params || {};
			for (const key of Object.keys(source)) {
				const value = source[key];
				if (value === undefined || value === null || value === "") continue;
				url.searchParams.set(key, String(value));
			}
			return fetch(url.toString(), { headers: { accept: "application/json" } })
				.then((response) =>
					response.json().catch(() => ({
						error: "安装端点不可用：当前宿主半是旧版，请重启 DSH 加载新版 lib/index.js 后再试",
					})));
		}

		function postInstall(payload) {
			return postApi("/aoci-panel/install", payload);
		}

		/** 复制到剪贴板；不可用时降级为临时 textarea 选中复制。 */
		function copyText(text) {
			try {
				if (navigator.clipboard && navigator.clipboard.writeText) {
					navigator.clipboard.writeText(text);
					return;
				}
			} catch (error) {
				/* 降级处理 */
			}
			try {
				const box = document.createElement("textarea");
				box.value = text;
				box.style.position = "fixed";
				box.style.opacity = "0";
				document.body.appendChild(box);
				box.select();
				document.execCommand("copy");
				box.remove();
			} catch (error) {
				/* 忽略复制失败 */
			}
		}

		/** 环境检查行：ok / info / warn / bad 四态。 */
		function checkRow(state, text) {
			const tone = state === true ? "ok" : state === "warn" ? "warn" : state === "info" ? "info" : "bad";
			const dot = tone === "ok" ? "✓" : tone === "warn" ? "!" : tone === "info" ? "i" : "✗";
			return react.createElement("div", { className: "aoci-check " + tone },
				react.createElement("span", { className: "aoci-dot" }, dot),
				react.createElement("span", { className: "aoci-v" }, text));
		}

		/** 复选框行。 */
		function optCheck(label, checked, onChange) {
			return react.createElement("label", { className: "aoci-opt aoci-opt-check" },
				react.createElement("input", { type: "checkbox", checked: checked, onChange: (event) => onChange(event.target.checked) }),
				react.createElement("span", { style: { color: "inherit", textTransform: "none", letterSpacing: "0" } }, label));
		}

		function Field(props) {
			return react.createElement("div", { className: "aoci-kv" },
				react.createElement("span", { className: "aoci-k" }, props.label),
				react.createElement("span", { className: "aoci-v" },
					props.value === "" || props.value === null || props.value === undefined ? "-" : String(props.value)));
		}

		function Chip(props) {
			return react.createElement("span", { className: "aoci-chip " + (props.tone || "") }, props.children);
		}

		/** 可折叠区块。 */
		function Collapse(props) {
			const state = react.useState(props.defaultOpen !== false);
			const open = state[0];
			const setOpen = state[1];
			return react.createElement("div", null,
				react.createElement("div", { className: "aoci-row", style: { cursor: "pointer" }, onClick: () => setOpen(!open) },
					react.createElement("span", { className: "aoci-collapse-btn" }, open ? "▾" : "▸"),
					react.createElement("span", { className: "aoci-k" }, props.title),
					props.extra || null),
				open ? props.children : null);
		}

		function countDrift(drift) {
			if (!drift) return [];
			const keys = [["missing", "缺失"], ["orphan", "孤儿"], ["stale", "陈旧"], ["unbaselined", "未基线"], ["line_ending_only", "仅行尾"], ["observed_new", "新增观察"], ["observed_changed", "变更观察"], ["observed_removed", "移除观察"]];
			const out = [];
			for (const pair of keys) {
				const list = drift[pair[0]];
				if (list && list.length > 0) out.push({ label: pair[1], count: list.length, files: list });
			}
			return out;
		}

		/** 把紧凑标签 `A+B+C+[D]+E` 按元卷词典解成中文含义。 */
		function decodeTag(tag, dictionary, domain) {
			const s = String(tag || "");
			if (s.length < 4) return null;
			const dict = dictionary && dictionary[domain] ? dictionary[domain] : null;
			const a = s.charAt(0);
			const b = s.charAt(1);
			const c = s.charAt(2);
			const e = s.charAt(s.length - 1);
			const d = s.length > 4 ? s.slice(3, s.length - 1) : "";
			const pick = (group, key) => {
				if (!dict || !dict[group]) return "";
				return dict[group][key] || "";
			};
			return [
				pick("A", a) ? pick("A", a) : a,
				pick("B", b) ? pick("B", b) : b,
				pick("C", c) ? pick("C", c) : c,
				d ? "D:" + d : "",
				pick("E", e) ? pick("E", e) : e,
			].filter((item) => item !== "");
		}

		/** 工作区行的治理徽章。 */
		function statusChips(item) {
			const chips = [];
			if (!item.hasIndex) {
				chips.push(react.createElement(Chip, { key: "no", tone: "warn" }, "未初始化"));
				return chips;
			}
			const gov = item.governance;
			const check = item.check;
			const status = item.status;
			const aligned = check ? check.governanceAligned : gov ? gov.governance_aligned === true : status ? null : null;
			if (aligned === true) chips.push(react.createElement(Chip, { key: "al", tone: "ok" }, "已对齐"));
			else if (aligned === false) chips.push(react.createElement(Chip, { key: "al", tone: "bad" }, "未对齐"));
			else chips.push(react.createElement(Chip, { key: "al", tone: "warn" }, item.cliError ? "无治理事实" : "…"));
			if (gov) {
				if (gov.recovery_pending) chips.push(react.createElement(Chip, { key: "rec", tone: "bad" }, "Recovery 待处理"));
				if (Number(gov.pending_transactions) > 0) chips.push(react.createElement(Chip, { key: "tx", tone: "bad" }, "事务 " + fmt(gov.pending_transactions)));
				if (gov.budget) chips.push(react.createElement(Chip, { key: "bud", tone: gov.budget.status === "healthy" ? "ok" : "warn" }, "预算 " + gov.budget.status));
			}
			if (status && status.reports_pending > 0) chips.push(react.createElement(Chip, { key: "rep", tone: "warn" }, "报告 " + fmt(status.reports_pending)));
			return chips;
		}

		/** 工作区行的卷状态。 */
		function volumeText(item) {
			const states = item.volumeStates || {};
			const keys = Object.keys(states);
			if (keys.length === 0) return "-";
			return keys.map((key) => key + ":" + states[key]).join(" ");
		}

		/** 按 DSH home 取可选补丁目标（新旧 home 兼容）。 */
		function patchTargetsOf(dsh) {
			const targets = (dsh && dsh.targets) || [{ target: "home", label: "DSH home（全局生效）" }];
			return targets.map((item) => item.target);
		}

		function patchTargetLabels(dsh) {
			const targets = (dsh && dsh.targets) || [{ target: "home", label: "DSH home（全局生效）" }];
			return targets.map((item) => item.label || item.target);
		}

		/**
		 * 安装向导：仓库尚无 aoci.txt 时的引导式安装。
		 * 环境预检 → 选项 → 动作预览 → 执行（aoci init / scan / DSH 补丁行）→ 后续步骤。
		 */
		function InstallWizard(props) {
			const repo = String(props.repo || "");
			const bin = String(props.bin || "");
			const [plan, setPlan] = react.useState(null);
			const [planErr, setPlanErr] = react.useState("");
			const [planBusy, setPlanBusy] = react.useState(true);
			const [binDirInput, setBinDirInput] = react.useState("");
			const [dshHomeInput, setDshHomeInput] = react.useState("");
			const [dirty, setDirty] = react.useState(false);
			const [opts, setOpts] = react.useState(null);
			const [installing, setInstalling] = react.useState(false);
			const [result, setResult] = react.useState(null);

			function fetchPlan() {
				setPlanBusy(true);
				setPlanErr("");
				setResult(null);
				fetchInstall({
					repo: repo,
					bin: bin,
					binDir: dirty ? binDirInput : "",
					dshHome: dirty ? dshHomeInput : "",
				}).then((res) => {
					setPlanBusy(false);
					if (!res || res.error) {
						setPlanErr(String((res && res.error) || "预检失败"));
						setPlan(null);
						return;
					}
					setPlan(res);
					setBinDirInput(res.binDir || "");
					setDshHomeInput((res.dsh && res.dsh.home) || "");
					setDirty(false);
					if (props.onBinDir && res.binDir) props.onBinDir(res.binDir);
					setOpts({
						locale: res.defaults && res.defaults.locale ? res.defaults.locale : "zh-CN",
						scopeProfile: res.defaults && res.defaults.scopeProfile ? res.defaults.scopeProfile : "production",
						hooks: !!(res.defaults && res.defaults.hooks),
						agent: res.defaults && res.defaults.agent ? res.defaults.agent : "",
						integrateDsh: res.defaults ? res.defaults.integrateDsh !== false : true,
						runScan: !(res.defaults && res.defaults.runScan === false),
						patchTarget: (res.defaults && res.defaults.patchTarget) || ((res.dsh && res.dsh.target) || "home"),
					});
				}).catch((error) => {
					setPlanBusy(false);
					setPlanErr(String(error && error.message ? error.message : error));
				});
			}

			react.useEffect(() => {
				fetchPlan();
			}, [repo, bin]);

			function onInstall() {
				if (!plan || plan.hasIndex || installing) return;
				setInstalling(true);
				postInstall({
					repo: repo,
					bin: plan.bin || bin,
					locale: opts.locale,
					scopeProfile: opts.scopeProfile,
					hooks: opts.hooks,
					agent: opts.agent,
					integrateDsh: opts.integrateDsh,
					runScan: opts.runScan,
					patchTarget: opts.patchTarget,
					dshHome: dshHomeInput,
				}).then((res) => {
					setInstalling(false);
					setResult(res || { error: "空响应" });
				}).catch((error) => {
					setInstalling(false);
					setResult({ error: String(error && error.message ? error.message : error) });
				});
			}

			const kids = [];
			kids.push(react.createElement("p", { className: "aoci-intro", key: "intro" },
				"AOCI 是模型生成、模型读取的仓库级认知层（aoci.txt 索引 + .aoci/ 治理资产）。安装会在该仓库生成索引骨架、治理配置与 AGENTS.md 认知契约区块（不伪造任何项目条目），可选建立基线指纹，并接入 DSH 会话工具。"));
			if (plan && plan.aociCliVersion) {
				kids.push(react.createElement("div", { className: "aoci-mini", key: "cliver" }, "aoci CLI：" + plan.aociCliVersion));
			}

			if (planBusy) kids.push(react.createElement("div", { className: "aoci-empty", key: "busy" }, "正在检测安装环境…"));
			if (planErr) kids.push(react.createElement("div", { className: "aoci-banner bad", key: "perr" }, planErr));

			if (plan && !plan.hasIndex) {
				const checks = [];
				checks.push(checkRow(true, "目标仓库：" + plan.repo));
				checks.push(checkRow(!!plan.bin, plan.bin
					? "aoci CLI：" + plan.bin
					: "未探测到 aoci 可执行文件；可修改目录后重新检测（CLI 来自官方仓库 aoci-spec/aoci-code）"));
				const dsh = plan.dsh || {};
				if (!dsh.home) {
					checks.push(checkRow("warn", "未定位到 DSH home；可在下方填写"));
				} else if (dsh.integrated) {
					checks.push(checkRow(true, "DSH 已接入该仓库（补丁行 id=" + dsh.integratedRowId + "，serverName=" + (dsh.integratedServerName || "?") + "）"));
				} else {
					checks.push(checkRow(true, "DSH home：" + dsh.home + (dsh.patchExists ? "" : "（补丁文件将新建）")));
				}
				if (dsh.homes && dsh.homes.length > 1) {
					const facts = Array.isArray(dsh.homeFacts) ? dsh.homeFacts : [];
					const legacy = facts[0] || null;
					const label = legacy && legacy.path ? legacy.path : dsh.homes.slice(1).join(" 、 ");
					const activeDays = typeof dsh.legacyActiveDays === "number" ? dsh.legacyActiveDays : 3;
					if (legacy && legacy.active) {
						checks.push(checkRow("warn",
							"旧 DSH home 最近仍有写入：" + label + "（最后 " + stampFull(legacy.lastWriteMs) + "）——多半是某个插件仍把状态写到旧 home，先迁移再归档；" +
							"切到当前 home 用 bind.legacyHome=off 可关闭探测"));
					} else {
						const idle = legacy && typeof legacy.idleDays === "number" ? "，静默 " + legacy.idleDays + " 天" : "";
						const last = legacy && legacy.lastWriteMs ? "，最后 " + stampFull(legacy.lastWriteMs) : "";
						checks.push(checkRow("info",
							"旧 DSH home 仅历史残留：" + label + last + idle + "（超过 " + activeDays + " 天无写入不再按并存告警）；" +
							"不需要时把 bind.legacyHome 设为 off 即可只认当前 home"));
					}
				}
				kids.push(react.createElement("div", { key: "checks" },
					react.createElement("div", { className: "aoci-sec" }, "环境检查"),
					react.createElement("div", { className: "aoci-checks" }, checks),
					react.createElement("div", { className: "aoci-row" },
						react.createElement("input", {
							className: "aoci-inline-input",
							placeholder: "aoci 可执行目录",
							value: binDirInput,
							onChange: (event) => { setBinDirInput(event.target.value); setDirty(true); },
						}),
						react.createElement("input", {
							className: "aoci-inline-input",
							placeholder: "DSH home（默认自动探测）",
							value: dshHomeInput,
							onChange: (event) => { setDshHomeInput(event.target.value); setDirty(true); },
						}),
						react.createElement("button", { className: "aoci-btn", disabled: planBusy || !dirty, onClick: fetchPlan }, "重新检测"))));

				if (opts) {
					const sel = (key, values, labels) => react.createElement("div", { className: "aoci-opt" },
						react.createElement("span", null, labels.title),
						react.createElement("select", {
							className: "aoci-select",
							value: opts[key],
							onChange: (event) => setOpts(Object.assign({}, opts, { [key]: event.target.value })),
						}, values.map((value, index) => react.createElement("option", { key: value, value: value }, labels.items[index]))));
					kids.push(react.createElement("div", { key: "opts" },
						react.createElement("div", { className: "aoci-sec" }, "安装选项"),
						react.createElement("div", { className: "aoci-opts" },
							sel("locale", ["zh-CN", "en-US"], { title: "项目 Locale", items: ["zh-CN 简体中文", "en-US English"] }),
							sel("scopeProfile", ["production", "full"], { title: "Managed Scope 配置", items: ["production（默认）", "full"] }),
							sel("agent", ["", "claude", "codex", "cursor", "opencode", "qoder", "all"], { title: "其他 Agent 接入（可选）", items: ["不接入", "claude（.mcp.json）", "codex（.codex/config.toml）", "cursor", "opencode", "qoder", "all"] }),
							sel("patchTarget", patchTargetsOf(dsh), { title: "DSH 补丁目标", items: patchTargetLabels(dsh) })),
						react.createElement("div", { className: "aoci-opts" },
							optCheck("接入 DSH：向补丁目标追加该仓库的 aoci MCP 服务器行（写前备份；重启 DSH 后生效）", opts.integrateDsh, (value) => setOpts(Object.assign({}, opts, { integrateDsh: value }))),
							optCheck("安装后执行 aoci scan 建立基线指纹（.aoci/baseline.json）", opts.runScan, (value) => setOpts(Object.assign({}, opts, { runScan: value }))),
							optCheck("同时安装宿主支持的生命周期 hook（Claude 写前 / Codex 压缩）", opts.hooks, (value) => setOpts(Object.assign({}, opts, { hooks: value }))))));

					const lines = [];
					lines.push("aoci init --repo <仓库> --locale " + opts.locale + " --scope-profile " + opts.scopeProfile + (opts.hooks ? " --hooks" : "") + (opts.agent ? " --agent " + opts.agent : ""));
					if (opts.runScan) lines.push("aoci scan --repo <仓库>");
					kids.push(react.createElement("div", { key: "preview" },
						react.createElement("div", { className: "aoci-sec" }, "将执行"),
						react.createElement("div", { className: "aoci-pre" }, lines.join("\n"))));
					if (opts.integrateDsh && dsh.block) {
						kids.push(react.createElement("div", { key: "previewYaml" },
							react.createElement("div", { className: "aoci-sec" }, "将追加到 " + (dsh.patchPath || "cordis.patch.yml")),
							react.createElement("div", { className: "aoci-pre" }, dsh.block)));
					}

					kids.push(react.createElement("div", { className: "aoci-row", key: "action" },
						react.createElement("button", { className: "aoci-btn primary", disabled: !plan.bin || installing, onClick: onInstall }, installing ? "安装中…" : "安装 AOCI"),
						react.createElement("span", { className: "aoci-k" }, "安装只写入该仓库的 AOCI 资产" + (opts.integrateDsh ? " 与 DSH 组合补丁行" : "") + "，不触碰业务代码。")));
				}
			}

			if (plan && plan.hasIndex) {
				kids.push(react.createElement("div", { className: "aoci-empty", key: "done" }, "该仓库已初始化 AOCI，无需安装；点击顶部「刷新」即可查看。"));
			}

			if (result) {
				const rkids = [];
				if (result.error) rkids.push(react.createElement("div", { className: "aoci-banner bad", key: "rerr" }, String(result.error)));
				for (const step of result.steps || []) {
					const ok = step.ran && step.exitCode === 0;
					rkids.push(react.createElement("div", { className: "aoci-step", key: step.key },
						react.createElement("div", { className: "aoci-row" },
							react.createElement(Chip, { tone: ok ? "ok" : "bad" }, ok ? "✓ 完成" : (step.ran ? "✗ exit=" + String(step.exitCode) : "✗ 未执行")),
							react.createElement("span", { className: "aoci-k" }, step.title)),
						step.command ? react.createElement("div", { className: "aoci-code" }, step.command) : null,
						step.output ? react.createElement("div", { className: "aoci-pre" }, step.output) : null,
						step.error ? react.createElement("div", { className: "aoci-bad" }, String(step.error)) : null,
						step.yaml ? react.createElement("div", null,
							react.createElement("div", { className: "aoci-k" }, "自动追加失败；可手动把下段追加到补丁目标："),
							react.createElement("div", { className: "aoci-pre" }, step.yaml)) : null));
				}
				if (result.ok) {
					const promptText = result.prompt || "";
					rkids.push(react.createElement("div", { key: "guide" },
						react.createElement("div", { className: "aoci-sec" }, "后续步骤"),
						react.createElement("ol", { className: "aoci-guide-list" }, (result.guide || []).map((item, index) => react.createElement("li", { key: index }, item))),
						react.createElement("div", { className: "aoci-promptbox" },
							react.createElement("input", { className: "aoci-input", readOnly: true, value: promptText }),
							react.createElement("button", { className: "aoci-btn", onClick: () => copyText(promptText) }, "复制提示词")),
						react.createElement("div", { className: "aoci-row", style: { marginTop: "8px" } },
							react.createElement("button", { className: "aoci-btn", onClick: props.onInstalled }, "刷新面板"))));
				}
				kids.push(react.createElement("div", { key: "result" },
					react.createElement("div", { className: "aoci-sec" }, result.ok ? "安装结果" : "安装失败"),
					rkids));
			}

			return react.createElement("div", { className: "aoci-card" },
				react.createElement("h4", null, "安装 AOCI"),
				kids);
		}

		/** 多仓库批量初始化（0.3.0）。 */
		function BatchWizard(props) {
			const [plan, setPlan] = react.useState(null);
			const [checked, setChecked] = react.useState({});
			const [busy, setBusy] = react.useState(true);
			const [err, setErr] = react.useState("");
			const [opts, setOpts] = react.useState({ locale: "zh-CN", scopeProfile: "production", agent: "", hooks: false, runScan: true, integrateDsh: true, patchTarget: "home" });
			const [running, setRunning] = react.useState(false);
			const [result, setResult] = react.useState(null);

			react.useEffect(() => {
				setBusy(true);
				fetchInstall({ repo: "", bin: props.bin || "" }).then((res) => {
					setBusy(false);
					if (res && res.error) setErr(String(res.error));
					else {
						setPlan(res);
						setOpts((prev) => Object.assign({}, prev, {
							patchTarget: (res.dsh && res.dsh.target) || "home",
						}));
					}
				}).catch((error) => {
					setBusy(false);
					setErr(String(error && error.message ? error.message : error));
				});
			}, []);

			const repos = (props.repos || []).filter((item) => !item.hasIndex);
			const selected = Object.keys(checked).filter((key) => checked[key]);

			function onRun() {
				if (selected.length === 0 || running) return;
				setRunning(true);
				setResult(null);
				postInstall({
					repos: selected,
					bin: (plan && plan.bin) || props.bin || "",
					locale: opts.locale,
					scopeProfile: opts.scopeProfile,
					agent: opts.agent,
					hooks: opts.hooks,
					runScan: opts.runScan,
					integrateDsh: opts.integrateDsh,
					patchTarget: opts.patchTarget,
				}).then((res) => {
					setRunning(false);
					setResult(res || { error: "空响应" });
				}).catch((error) => {
					setRunning(false);
					setResult({ error: String(error && error.message ? error.message : error) });
				});
			}

			const kids = [];
			kids.push(react.createElement("p", { className: "aoci-intro", key: "intro" },
				"批量初始化：对多个未构建 AOCI 的工作区依次执行 aoci init（+scan）并各自接入 DSH。每个仓库使用独立的行 id / serverName（防碰撞），按顺序执行。"));
			if (plan && plan.aociCliVersion) {
				kids.push(react.createElement("div", { className: "aoci-mini", key: "cliver" }, "aoci CLI：" + plan.aociCliVersion));
			}
			if (busy) kids.push(react.createElement("div", { className: "aoci-empty", key: "busy" }, "正在检测…"));
			if (err) kids.push(react.createElement("div", { className: "aoci-banner bad", key: "err" }, err));
			if (plan && plan.error) kids.push(react.createElement("div", { className: "aoci-banner bad", key: "planerr" }, String(plan.error)));
			if (repos.length === 0) {
				kids.push(react.createElement("div", { className: "aoci-empty", key: "none" }, "所有注册工作区都已初始化 AOCI。"));
			} else {
				kids.push(react.createElement("div", { key: "pick" },
					react.createElement("div", { className: "aoci-sec" }, "选择工作区（" + selected.length + "/" + repos.length + "）"),
					react.createElement("div", { className: "aoci-checks" },
						repos.map((item) => optCheck(
							(item.title || item.path) + " —— " + item.path,
							!!checked[item.path],
							(value) => setChecked(Object.assign({}, checked, { [item.path]: value })))))));
				kids.push(react.createElement("div", { key: "opts" },
					react.createElement("div", { className: "aoci-sec" }, "统一选项"),
					react.createElement("div", { className: "aoci-opts" },
						react.createElement("div", { className: "aoci-opt" },
							react.createElement("span", null, "项目 Locale"),
							react.createElement("select", { className: "aoci-select", value: opts.locale, onChange: (e) => setOpts(Object.assign({}, opts, { locale: e.target.value })) },
								react.createElement("option", { value: "zh-CN" }, "zh-CN 简体中文"),
								react.createElement("option", { value: "en-US" }, "en-US English"))),
						react.createElement("div", { className: "aoci-opt" },
							react.createElement("span", null, "Managed Scope"),
							react.createElement("select", { className: "aoci-select", value: opts.scopeProfile, onChange: (e) => setOpts(Object.assign({}, opts, { scopeProfile: e.target.value })) },
								react.createElement("option", { value: "production" }, "production（默认）"),
								react.createElement("option", { value: "full" }, "full"))),
						react.createElement("div", { className: "aoci-opt" },
							react.createElement("span", null, "DSH 补丁目标"),
							react.createElement("select", { className: "aoci-select", value: opts.patchTarget, onChange: (e) => setOpts(Object.assign({}, opts, { patchTarget: e.target.value })) },
								patchTargetsOf(plan && plan.dsh).map((value, index) =>
									react.createElement("option", { key: value, value: value }, patchTargetLabels(plan && plan.dsh)[index]))))),
					react.createElement("div", { className: "aoci-opts" },
						optCheck("接入 DSH（每个仓库独立 serverName）", opts.integrateDsh, (v) => setOpts(Object.assign({}, opts, { integrateDsh: v }))),
						optCheck("执行 aoci scan 建立基线", opts.runScan, (v) => setOpts(Object.assign({}, opts, { runScan: v }))))));
				kids.push(react.createElement("div", { className: "aoci-row", key: "run" },
					react.createElement("button", { className: "aoci-btn primary", disabled: selected.length === 0 || running, onClick: onRun }, running ? "初始化中…" : "批量初始化 " + selected.length + " 个工作区"),
					react.createElement("span", { className: "aoci-k" }, "按顺序执行；单个失败不影响后续仓库。")));
			}
			if (result) {
				const rows = (result.results || []).map((item) => react.createElement("div", { className: "aoci-step", key: item.repo },
					react.createElement("div", { className: "aoci-row" },
						react.createElement(Chip, { tone: item.ok ? "ok" : "bad" }, item.ok ? "✓" : "✗"),
						react.createElement("span", { className: "aoci-k" }, item.repo)),
					item.error ? react.createElement("div", { className: "aoci-bad" }, String(item.error)) : null,
					item.integration ? react.createElement("div", { className: "aoci-mini" }, "serverName=" + item.integration.serverName) : null));
				kids.push(react.createElement("div", { key: "result" },
					react.createElement("div", { className: "aoci-sec" }, "批量结果（" + (result.okCount || 0) + "/" + (result.total || 0) + " 成功）"),
					rows,
					react.createElement("div", { className: "aoci-row", style: { marginTop: "8px" } },
						react.createElement("button", { className: "aoci-btn", onClick: props.onInstalled }, "刷新面板"))));
			}
			return react.createElement("div", { className: "aoci-card" },
				react.createElement("h4", null, "批量初始化 AOCI"),
				kids);
		}

		/** 绑定诊断卡片（0.3.0）。 */
		function BindingCard(props) {
			const repo = String(props.repo || "");
			const bin = String(props.bin || "");
			const [data, setData] = react.useState(null);
			const [busy, setBusy] = react.useState(true);
			const [err, setErr] = react.useState("");
			const [fixing, setFixing] = react.useState(false);
			const [fixNote, setFixNote] = react.useState("");

			function load() {
				setBusy(true);
				setErr("");
				setFixNote("");
				api("/aoci-panel/binding", { repo, bin }).then((res) => {
					setBusy(false);
					if (!res || res.error) setErr(String((res && res.error) || "诊断失败"));
					else setData(res);
				}).catch((error) => {
					setBusy(false);
					setErr(String(error && error.message ? error.message : error));
				});
			}

			react.useEffect(() => {
				load();
			}, [repo, bin]);

			function onFix() {
				if (fixing) return;
				setFixing(true);
				setFixNote("");
				postApi("/aoci-panel/fix-binding", { repo, bin }).then((res) => {
					setFixing(false);
					if (!res || res.error) setFixNote(String((res && res.error) || "修复失败"));
					else {
						setFixNote(res.note || "已修复");
						load();
					}
				}).catch((error) => {
					setFixing(false);
					setFixNote(String(error && error.message ? error.message : error));
				});
			}

			const kids = [];
			if (busy) kids.push(react.createElement("div", { className: "aoci-empty", key: "busy" }, "正在诊断绑定…"));
			if (err) kids.push(react.createElement("div", { className: "aoci-banner bad", key: "err" }, err));
			if (fixNote) kids.push(react.createElement("div", { className: "aoci-banner ok", key: "fix" }, fixNote));
			if (data) {
				if ((data.rows || []).length === 0) {
					kids.push(react.createElement("div", { className: "aoci-mini", key: "norows" }, "未发现任何 dsh-mcp-client 补丁行。"));
				} else {
					kids.push(react.createElement("div", { key: "rows" },
						react.createElement("div", { className: "aoci-sec" }, "MCP 补丁行"),
						react.createElement("div", { className: "aoci-list aoci-scroll" },
							data.rows.map((row, index) => react.createElement("div", { className: "aoci-item", key: index, style: { cursor: "default" } },
								react.createElement(Chip, { tone: row.matches ? "ok" : "" }, row.target),
								react.createElement("span", { className: "aoci-name" }, row.id),
								react.createElement("span", { className: "aoci-tag" }, row.serverName ? "mcp__" + row.serverName + "__" : "(无 serverName)"),
								react.createElement("span", { className: "aoci-f" }, row.repo || row.command))))));
				}
				for (const finding of data.findings || []) {
					kids.push(react.createElement("div", { key: "f-" + finding.code, className: "aoci-banner " + (finding.tone === "bad" ? "bad" : "") },
						react.createElement("div", null, react.createElement("b", null, finding.code + "："), finding.message),
						finding.fix ? react.createElement("div", { className: "aoci-mini" }, "修复：" + finding.fix) : null));
				}
				kids.push(react.createElement("div", { key: "prompts" },
					react.createElement("div", { className: "aoci-sec" }, "给 Agent 的提示词"),
					(data.prompts || []).map((prompt) => react.createElement("div", { className: "aoci-prompt-card", key: prompt.key },
						react.createElement("div", { className: "aoci-k" }, prompt.title),
						react.createElement("div", { className: "aoci-pre", style: { margin: "0" } }, prompt.text),
						react.createElement("div", { className: "aoci-row" },
							react.createElement("button", { className: "aoci-btn", onClick: () => copyText(prompt.text) }, "复制"))))));
				kids.push(react.createElement("div", { className: "aoci-row", key: "actions" },
					react.createElement("button", { className: "aoci-btn", onClick: load }, "重新诊断"),
					react.createElement("button", { className: "aoci-btn", disabled: fixing, onClick: onFix }, fixing ? "修复中…" : "修复绑定（归一 command / --repo）")));
			}
			return react.createElement("div", { className: "aoci-card" },
				react.createElement("h4", null, "绑定诊断"),
				kids);
		}

		/** 多工作区总览（0.3.0）。 */
		function OverviewList(props) {
			const [data, setData] = react.useState(null);
			const [busy, setBusy] = react.useState(true);
			const [err, setErr] = react.useState("");
			const [q, setQ] = react.useState("");
			const [sortKey, setSortKey] = react.useState("title");
			const [sel, setSel] = react.useState("");
			const [detail, setDetail] = react.useState(null);
			const [detailBusy, setDetailBusy] = react.useState(false);
			const [actionOut, setActionOut] = react.useState(null);
			const [actionBusy, setActionBusy] = react.useState("");
			const [timeline, setTimeline] = react.useState([]);

			function note(text) {
				setTimeline((prev) => [{ ts: Date.now(), text: String(text) }].concat(prev).slice(0, 12));
			}

			function load(force) {
				setBusy(true);
				setErr("");
				api("/aoci-panel/workspaces", {
					sessionId: props.sessionId || "",
					binDir: props.binDir || "",
					bin: props.bin || "",
					force: force ? "1" : "",
				}).then((res) => {
					setBusy(false);
					if (!res || res.error) setErr(String((res && res.error) || "读取失败"));
					else {
						setData(res);
						note("工作区总览已刷新（" + (res.workspaces || []).length + " 个工作区）");
					}
				}).catch((error) => {
					setBusy(false);
					setErr(String(error && error.message ? error.message : error));
				});
			}

			react.useEffect(() => {
				load(false);
			}, [props.bin]);

			function openDetail(item) {
				setSel(item.path);
				setDetailBusy(true);
				setDetail(null);
				setActionOut(null);
				api("/aoci-panel/state", {
					sessionId: props.sessionId || "",
					binDir: props.binDir || "",
					bin: props.bin || "",
					repo: item.path,
				}).then((res) => {
					setDetailBusy(false);
					setDetail(res && res.snapshot ? res.snapshot : { error: (res && res.error) || "无快照" });
					if (props.onPickRepo) props.onPickRepo(item.path);
				}).catch((error) => {
					setDetailBusy(false);
					setDetail({ error: String(error && error.message ? error.message : error) });
				});
			}

			function runQuick(action, repo) {
				if (actionBusy) return;
				setActionBusy(action);
				setActionOut(null);
				postApi("/aoci-panel/action", { repo, bin: props.bin || "", action }).then((res) => {
					setActionBusy("");
					setActionOut(res || { error: "空响应" });
					note("快捷动作 " + action + "：" + (res && res.ok ? "完成" : String((res && res.error) || "失败")));
					if (action === "verify" || action === "check") load(false);
				}).catch((error) => {
					setActionBusy("");
					setActionOut({ error: String(error && error.message ? error.message : error) });
				});
			}

			const workspaces = (data && data.workspaces) || [];
			const needle = q.trim().toLowerCase();
			const filtered = needle
				? workspaces.filter((item) =>
					String(item.title || "").toLowerCase().indexOf(needle) >= 0 ||
					String(item.path || "").toLowerCase().indexOf(needle) >= 0 ||
					String(item.project || "").toLowerCase().indexOf(needle) >= 0)
				: workspaces.slice();
			filtered.sort((a, b) => {
				if (sortKey === "entries") return (b.entryCount || 0) - (a.entryCount || 0);
				if (sortKey === "status") {
					const rank = (item) => (!item.hasIndex ? 0 : item.check && item.check.governanceAligned ? 2 : 1);
					return rank(a) - rank(b) || String(a.title).localeCompare(String(b.title));
				}
				return String(a.title || a.path).localeCompare(String(b.title || b.path));
			});

			const kids = [];
			kids.push(react.createElement("div", { className: "aoci-subbar", key: "bar" },
				react.createElement("input", {
					className: "aoci-input",
					style: { flex: "1 1 180px" },
					placeholder: "搜索工作区（标题 / 路径 / 项目）…",
					value: q,
					onChange: (event) => setQ(event.target.value),
				}),
				react.createElement("select", { className: "aoci-select", value: sortKey, onChange: (event) => setSortKey(event.target.value) },
					react.createElement("option", { value: "title" }, "按名称排序"),
					react.createElement("option", { value: "entries" }, "按条目数排序"),
					react.createElement("option", { value: "status" }, "按治理状态排序")),
				react.createElement("button", { className: "aoci-btn", disabled: busy, onClick: () => load(true) }, busy ? "刷新中…" : "刷新")));
			if (err) kids.push(react.createElement("div", { className: "aoci-banner bad", key: "err" }, err));
			if (busy && !data) kids.push(react.createElement("div", { className: "aoci-empty", key: "busy" }, "正在聚合各工作区状态…"));
			kids.push(react.createElement("div", { className: "aoci-overview-list", key: "list" },
				filtered.map((item) => react.createElement("div", {
					key: item.path,
					className: "aoci-overview-row" + (sel === item.path ? " sel" : ""),
					onClick: () => openDetail(item),
				},
					react.createElement("div", { className: "aoci-row" },
						react.createElement("b", null, item.title || item.path),
						item.isSession ? react.createElement(Chip, { tone: "ok" }, "当前会话") : null,
						statusChips(item),
						react.createElement("span", { className: "aoci-spacer" }),
						react.createElement("span", { className: "aoci-mini" }, "条目 " + fmt(item.entryCount) + " · " + volumeText(item))),
					react.createElement("div", { className: "aoci-mini" }, item.path),
					react.createElement("div", { className: "aoci-row" },
						react.createElement("span", { className: "aoci-mini" }, item.binding && item.binding.length > 0
							? item.binding.map((b) => (b.namespace || "(未命名)") + (b.conflict ? "⚠冲突" : "")).join("、")
							: "未绑定 aoci MCP"),
						react.createElement("span", { className: "aoci-spacer" }),
						react.createElement("span", { className: "aoci-mini" },
							"最后 verify：" + isoShort(item.offline && item.offline.lastVerify) +
							(item.offline && item.offline.lastVerifyResult ? "（" + item.offline.lastVerifyResult + "）" : "") +
							" · 数据 " + stamp(item.cachedAt)))))));
			if (sel && detailBusy) kids.push(react.createElement("div", { className: "aoci-empty", key: "db" }, "正在深取该仓库快照…"));
			if (sel && detail) {
				const dkids = [];
				if (detail.error) dkids.push(react.createElement("div", { className: "aoci-banner bad", key: "derr" }, String(detail.error)));
				if (detail.hasIndex === false) {
					dkids.push(react.createElement("div", { className: "aoci-empty", key: "dno" }, "该仓库没有 aoci.txt —— 在「单仓库」标签用安装向导初始化。"));
				} else if (detail.hasIndex) {
					const gov = detail.governance;
					const check = detail.check;
					dkids.push(react.createElement("div", { className: "aoci-grid", key: "dgrid" },
						react.createElement(Field, { label: "项目", value: detail.project }),
						react.createElement(Field, { label: "条目", value: fmt((detail.entries || []).length) }),
						react.createElement(Field, { label: "对齐", value: check ? (check.governanceAligned ? "是" : "否") : "-" }),
						react.createElement(Field, { label: "下一步", value: check ? check.nextAction : "-" }),
						react.createElement(Field, { label: "预算", value: gov && gov.budget ? gov.budget.status + " " + fmt(gov.budget.whole_index_tokens) + "/" + fmt(gov.budget.target_tokens) : "-" }),
						react.createElement(Field, { label: "Recovery", value: gov ? (gov.recovery_pending ? "待处理" : "无") : "-" })));
					if (gov) {
						const drift = countDrift(gov.code_drift);
						if (drift.length > 0) {
							dkids.push(react.createElement("div", { key: "ddrift", style: { marginTop: "6px" } },
								react.createElement("div", { className: "aoci-k" }, "Code 漂移"),
								react.createElement("div", { className: "aoci-row" }, drift.map((item) => react.createElement(Chip, { key: item.label, tone: "bad" }, item.label + " " + fmt(item.count))))));
						}
					}
					dkids.push(react.createElement("div", { key: "dquick" },
						react.createElement("div", { className: "aoci-sec" }, "快捷动作"),
						react.createElement("div", { className: "aoci-row" },
							["verify", "check", "status", "doctor", "guide"].map((action) =>
								react.createElement("button", {
									key: action,
									className: "aoci-btn",
									disabled: !!actionBusy,
									onClick: (event) => { event.stopPropagation(); runQuick(action, sel); },
								}, actionBusy === action ? action + "…" : action)))));
					if (actionOut) {
						if (actionOut.error) {
							dkids.push(react.createElement("div", { className: "aoci-banner bad", key: "aerr" }, String(actionOut.error)));
						} else if (actionOut.summary) {
							const s = actionOut.summary;
							dkids.push(react.createElement("div", { key: "asum" },
								react.createElement("div", { className: "aoci-banner ok" }, actionOut.action + "：" + s.headline),
								(s.explain || []).map((item, index) => react.createElement("div", { key: index, className: "aoci-mini" }, "· " + item.text + (item.fix ? "（修复：" + item.fix + "）" : ""))),
								s.next ? react.createElement("div", { className: "aoci-mini", style: { marginTop: "4px" } }, "下一步：" + s.next) : null));
							dkids.push(react.createElement(Collapse, { key: "araw", title: "动作原始输出（JSON）", defaultOpen: false },
								react.createElement("div", { className: "aoci-pre" }, JSON.stringify(actionOut.json, null, 2))));
						}
					}
				}
				kids.push(react.createElement("div", { className: "aoci-card", key: "detail", style: { marginTop: "4px" } },
					react.createElement("h4", null, "仓库详情 · " + sel),
					dkids));
			}
			kids.push(react.createElement(Collapse, { key: "timeline", title: "最近操作时间线（本面板）", defaultOpen: false },
				react.createElement("div", { className: "aoci-timeline" },
					timeline.length === 0
						? react.createElement("div", { className: "aoci-mini" }, "暂无操作")
						: timeline.map((item, index) => react.createElement("div", { key: index }, stamp(item.ts) + "  " + item.text)))));
			return kids;
		}

		/** 常驻引导卡片：AOCI 概念、生命周期、面板说明与常用命令。 */
		function GuideCard() {
			return react.createElement("div", { className: "aoci-card" },
				react.createElement("h4", null, "AOCI 引导"),
				react.createElement("div", { className: "aoci-sec" }, "AOCI 是什么"),
				react.createElement("p", { className: "aoci-intro" },
					"AOCI 为仓库维护一个稳定、可版本化、可增量维护的认知层：根清单 aoci.txt 与各卷文件按「每个受管对象一条 Entry」描述职责、关系、对外契约与关键约束，由模型生成、模型读取，跨任务复用对系统的理解。"),
				react.createElement("div", { className: "aoci-sec" }, "生命周期"),
				react.createElement("ol", { className: "aoci-guide-list" },
					react.createElement("li", null, "安装：aoci init 生成索引骨架、.aoci/ 治理配置与 AGENTS.md 认知契约；aoci scan 建立基线指纹。未初始化的仓库在本面板会直接进入安装向导（支持批量）。"),
					react.createElement("li", null, "构建：在该仓库的会话中让 Agent 建立完整索引 —— Agent 会先调 aoci_rules 取得运行合同，再按实时 Guide 的阶段与安全停点创作 Header 与 Entries（机器不生成语义）。"),
					react.createElement("li", null, "使用：新会话开始时 Agent 通过 aoci_overview 建立认知；局部不确定时用 aoci_search / aoci_get_entries 定向检索。"),
					react.createElement("li", null, "维护：受管对象变化后，Agent 在收尾时调 aoci_maintain 领取批次并经 aoci_update_entry 提交语义更新；本面板「校验」随时可跑 aoci verify。")),
				react.createElement("div", { className: "aoci-sec" }, "面板区块"),
				react.createElement("ol", { className: "aoci-guide-list" },
					react.createElement("li", null, "多工作区：一屏聚合所有注册工作区的治理状态、卷、绑定与最后 verify；点行展开详情与快捷动作。"),
					react.createElement("li", null, "单仓库：索引概览、治理状态、条目浏览（F/R/A/S 全文 + 标签解义）。"),
					react.createElement("li", null, "绑定诊断：MCP serverName / 工具命名空间 / 仓库指向核对，附修复动作与可复制提示词。"),
					react.createElement("li", null, "初始化：单仓库安装向导与多工作区批量初始化。")),
				react.createElement("div", { className: "aoci-sec" }, "常用命令"),
				react.createElement("div", { className: "aoci-pre" },
					"aoci status --json      # 对齐状态速览\n" +
					"aoci check --json       # 提交前聚合检查\n" +
					"aoci verify             # 校验治理状态\n" +
					"aoci doctor             # 环境与 agent 接入诊断\n" +
					"aoci index agent guide  # 任务协议阶段与下一步\n" +
					"aoci ui                 # 本地只读状态页"),
				react.createElement("div", { className: "aoci-k", style: { marginTop: "6px" } },
					"DSH 接入：在当前 DSH home 的 cordis.patch.yml（或指定 profile 补丁）保持一条 dsh-mcp-client 行，工具以 mcp__<serverName>__aoci_* 形式出现在会话中；同机多个仓库绑定并存时认准各自 serverName 前缀，改补丁后需重启 DSH。"));
		}

		/**
		 * 插件自身版本与更新卡片：展示当前版本、安装 profile、最新版本与一条
		 * 可复制的更新命令。更新动作不在页面内执行（改 profile 后必须重启 DSH），
		 * 面板只负责把命令准备好并说明生效方式。
		 */
		function AboutCard(props) {
			const about = (props && props.about) || {};
			const [copied, setCopied] = react.useState(false);
			const version = String(about.version || "?");
			const latest = about.latest ? String(about.latest) : "";
			const command = String(about.updateCommand || "");
			const enabled = about.enabled !== false;
			const updateAvailable = about.updateAvailable === true;
			const rows = [
				["当前版本", "v" + version],
				["安装 profile", String(about.profile || "desktop")],
				["aoci 目录", String((about.config && about.config.binDir) || "")],
				["缓存", about.config && about.config.cacheTtlMs > 0 ? Math.round(about.config.cacheTtlMs / 1000) + " 秒" : "进程内（显式刷新）"],
			];
			const kids = [
				react.createElement("h4", { key: "t" }, "插件版本与更新"),
				react.createElement("div", { className: "aoci-kv", key: "rows" },
					rows.map((pair) => react.createElement("div", { className: "aoci-kv-row", key: pair[0] },
						react.createElement("span", { className: "aoci-k" }, pair[0]),
						react.createElement("span", { className: "aoci-v" }, pair[1])))),
			];
			if (!enabled) {
				kids.push(react.createElement("div", { className: "aoci-mini", key: "off" }, "更新检查已关闭（config.updateCheck=false）。"));
			} else if (about.error) {
				kids.push(react.createElement("div", { className: "aoci-banner", key: "err" }, "检查更新失败：" + String(about.error) + "（不影响面板使用）"));
			} else if (latest) {
				kids.push(react.createElement("div", { className: "aoci-mini", key: "latest" },
					"最新版本 v" + latest + "（检查于 " + stamp(about.checkedAt) + "）" +
					(updateAvailable ? " · 有新版本可用" : " · 已是最新")));
			}
			if (updateAvailable && command) {
				kids.push(react.createElement("div", { className: "aoci-pre", key: "cmd" }, command));
				kids.push(react.createElement("div", { className: "aoci-row", key: "actions" },
					react.createElement("button", {
						className: "aoci-btn primary",
						onClick: () => {
							copyText(command);
							setCopied(true);
						},
					}, copied ? "已复制" : "复制更新命令"),
					react.createElement("button", {
						className: "aoci-btn",
						disabled: props.busy,
						onClick: () => props.onCheck && props.onCheck(true),
					}, props.busy ? "检查中…" : "重新检查"),
					react.createElement("a", {
						className: "aoci-btn",
						href: String(about.homepage || "https://github.com/donyue7/dsh-aoci-panel"),
						target: "_blank",
						rel: "noreferrer",
					}, "项目主页")));
				kids.push(react.createElement("div", { className: "aoci-k", key: "note" },
					"更新会改写当前 profile 的依赖与 bundles；执行后必须重启 DSH，新的宿主半才会装载。"));
			} else {
				kids.push(react.createElement("div", { className: "aoci-row", key: "recheck" },
					react.createElement("button", {
						className: "aoci-btn",
						disabled: props.busy,
						onClick: () => props.onCheck && props.onCheck(true),
					}, props.busy ? "检查中…" : "检查更新")));
			}
			return react.createElement("div", { className: "aoci-card" }, kids);
		}

		/**
		 * 认知视图：回答三个问题 —— 项目怎么长成现在这样（演进）、AI 到底做了
		 * 什么（治理账本），以及 AOCI 这套东西该怎么读（术语 + 一条真实条目）。
		 *
		 * 数据来自 /aoci-panel/cognition（解析逻辑见 lib/cognition.js，用例见
		 * scripts/test-cognition.mjs 与 scripts/test-client-cognition.mjs）：
		 * 全部只读，不写业务文件、不改 aoci 正式资产。
		 */
		function CognitionView(props) {
			const el = react.createElement;
			const repo = (props && props.repo) || "";
			const bin = (props && props.bin) || "";
			const binDir = (props && props.binDir) || "";
			const [data, setData] = react.useState(null);
			const [err, setErr] = react.useState("");
			const [busy, setBusy] = react.useState(true);
			const [tab, setTab] = react.useState("overview");
			const [archive, setArchive] = react.useState("ledger");
			const [q, setQ] = react.useState("");
			const [openDirs, setOpenDirs] = react.useState({});

			function fetchData() {
				if (!repo) {
					setBusy(false);
					return;
				}
				setBusy(true);
				setErr("");
				api("/aoci-panel/cognition", { repo: repo, bin: bin, binDir: binDir }).then((res) => {
					setBusy(false);
					if (!res || res.error) {
						setErr(String((res && res.error) || "读取认知数据失败"));
						return;
					}
					setData(res);
				}).catch((error) => {
					setBusy(false);
					setErr(String(error && error.message ? error.message : error));
				});
			}

			// 只在仓库 / 二进制变化时取数：tab 切换是纯前端状态，不该重算整仓。
			react.useEffect(() => {
				fetchData();
			}, [repo, bin, binDir]);

			if (!repo) {
				return el("div", { className: "aoci-card" },
					el("h4", null, "认知"),
					el("p", { className: "aoci-intro" }, "先在「多工作区」或「单仓库」里选中一个仓库；这里会显示 AOCI 对该仓库的实际价值：记住了多少、缺哪些约束、改了什么东西。"));
			}
			if (busy && !data) {
				return el("div", { className: "aoci-card" }, el("p", { className: "aoci-intro" }, "载入认知数据…"));
			}
			if (err) {
				return el("div", { className: "aoci-card" },
					el("div", { className: "aoci-banner bad" }, err),
					el("div", { className: "aoci-row" }, el("button", { className: "aoci-btn", onClick: fetchData }, "重试")));
			}
			if (!data) return el("div", { className: "aoci-card" }, el("p", { className: "aoci-intro" }, "无数据"));
			if (data.hasIndex === false) {
				return el("div", { className: "aoci-card" },
					el("h4", null, "认知"),
					el("p", { className: "aoci-intro" }, "该仓库还没有 aoci.txt；可到「初始化」tab 接入后再回来看。"));
			}

			const m = data.metrics || {};
			const evo = data.evolution || {};
			const ag = data.agent || {};
			const growth = evo.growth || {};
			const dash = (value, suffix) => (value === null || value === undefined ? "—" : String(value) + (suffix || ""));
			const pct = (part, total) => (Number(total) > 0 ? Math.round((Number(part) / Number(total)) * 100) : null);
			const sign = (value) => (Number(value) > 0 ? "＋" + value : String(value));
			const opLabel = (op) => {
				const row = (ag.operations || []).filter((item) => item.op === op)[0];
				return row ? row.label : op;
			};

			// 一句话结论：先说「记住了什么」，再说「怎么变成现在这样」，最后说「有没有事」。
			const verdictParts = [];
			if (m.entryCount !== null && m.entryCount !== undefined) {
				verdictParts.push("AOCI 为这个仓库记住了 " + m.entryCount + " 条认知" +
					(m.sourceCount ? "（覆盖 " + m.entryCount + "/" + m.sourceCount + " 个受管文件）" : ""));
			}
			if (m.sPresent !== null && m.sPresent !== undefined) {
				verdictParts.push("其中 " + m.sPresent + " 条带硬约束（S）");
			}
			if (evo.basis === "git" && growth.points) {
				verdictParts.push("索引在 " + dash(growth.days) + " 天里经过 " + growth.commitCount + " 次提交、" +
					"条目从 " + growth.from + " 变到 " + growth.to);
			}
			if (ag.available) {
				verdictParts.push("治理账本记到 " + ag.events + " 件 AI/人工动作，最近一次检查" +
					(ag.checks && ag.checks.lastResult === "ok" ? "通过" : "需要留意"));
			}
			const verdict = verdictParts.length > 0 ? verdictParts.join("；") + "。" : "暂无可汇总的事实。";

			const cards = [
				{
					k: "记忆覆盖",
					v: dash(m.entryCount) + " / " + dash(m.sourceCount),
					d: "覆盖 " + dash(m.coveragePct, "%") + " · 盲区 " + dash(m.blindSpots),
				},
				{
					k: "约束缺口",
					v: dash(m.missingConstraints, " 条"),
					d: "高价值 " + dash(m.important) + " 条中缺 S · S 覆盖 " + dash(m.sPresent) + "/" + dash(m.sEntries),
				},
				{
					k: "索引预算",
					v: typeof m.budgetTokens === "number" && typeof m.budgetTarget === "number"
						? (m.budgetTokens / 1000).toFixed(1) + "K / " + (m.budgetTarget / 1000).toFixed(0) + "K"
						: "—",
					d: "已用 " + dash(m.budgetPct, "%") + " · " + String(m.budgetStatus || "—"),
				},
				{
					k: "治理状态",
					v: m.aligned === null || m.aligned === undefined ? "未知" : m.aligned ? "aligned" : "未对齐",
					d: "漂移 " + dash(m.driftCount) + " · 待办 " + dash(m.pendingTransactions) + " · 受管 " + dash(m.scopeIndex),
				},
				{
					k: "最近认知更新",
					v: m.latest ? m.latest.hash : "—",
					d: m.latest ? m.latest.subject : "暂无提交记录",
				},
			];

			const tabs = [["overview", "概览"], ["evolution", "演进"], ["agent", "AI 行动"], ["read", "读懂 AOCI"], ["archive", "档案"]];

			const body = [];

			// —— 概览 ——————————————————————————————————————————————
			if (tab === "overview") {
				body.push(el("div", { className: "aoci-cog-row", key: "verdict" },
					el("div", { className: "h" },
						el("span", { className: "aoci-k" }, "一句话"),
						el("span", { className: "aoci-spacer" }),
						el("button", { className: "aoci-btn", onClick: () => setTab("evolution") }, "看演进"),
						el("button", { className: "aoci-btn", onClick: () => setTab("agent") }, "看 AI 做了什么"),
						el("button", { className: "aoci-btn", onClick: () => setTab("read") }, "AOCI 是什么")),
					el("div", { className: "f" }, verdict)));

				body.push(el("div", { className: "aoci-cog-cards", key: "cards" }, cards.map((card) =>
					el("div", { className: "aoci-cog-card", key: card.k },
						el("div", { className: "l" }, card.k),
						el("div", { className: "v" }, card.v),
						el("div", { className: "l" }, card.d)))));

				const latest = data.recentCommits && data.recentCommits[0] ? data.recentCommits[0] : null;
				if (latest) {
					body.push(el("div", { className: "aoci-sec", key: "sec-latest" }, "最近一次索引更新"),
						el("div", { className: "aoci-cog-row", key: "latest" },
							el("div", { className: "h" },
								el("span", { className: "aoci-tag" }, latest.hash),
								el("span", { className: "aoci-k" }, isoMinute(latest.date)),
								el("span", { className: "aoci-name" }, latest.subject),
								el("span", { className: "aoci-spacer" }),
								el("span", { className: "aoci-mini" },
									"＋" + Number(latest.adds || 0) + " ～" + Number(latest.updates || 0) +
									" －" + Number(latest.removes || 0))),
							(latest.ops || []).slice(0, 6).map((op, index) =>
								el("div", { className: "f", key: "op" + index },
									(op.kind === "add" ? "＋ 新增 " : op.kind === "del" ? "－ 删除 " : "～ 改写 ") +
									(op.dir ? op.dir + "/" : "") + op.name +
									(op.tags ? "  [" + op.tags + "]" : "") +
									(op.before && (op.after || op.f) && op.before !== (op.after || op.f) ? "  " + op.before + " → " + (op.after || op.f) : "")))));
				}

				const attention = ag.attention || [];
				body.push(el("div", { className: "aoci-sec", key: "sec-att" }, "需要注意"));
				if (attention.length === 0) {
					body.push(el("p", { className: "aoci-intro", key: "att-none" },
						ag.available ? "账本里没有失败、异常退出或未完成恢复的事件。" : "没有读到 .aoci/ledger.jsonl（仓库可能还没跑过治理）。"));
				} else {
					body.push(el("div", { className: "aoci-scroll", key: "att-list" }, attention.map((row, index) =>
						el("div", { className: "aoci-cog-row", key: "att" + index },
							el("div", { className: "h" },
								el("span", { className: "aoci-tag" }, row.label),
								el("span", { className: "aoci-mini" }, isoShort(row.ts)),
								el("span", { className: "aoci-spacer" }),
								el("span", { className: "aoci-bad" }, row.result)),
							el("div", { className: "f" }, row.detail)))));
				}
			}

			// —— 演进 ——————————————————————————————————————————————
			if (tab === "evolution") {
				const points = evo.points || [];
				if (points.length === 0) {
					body.push(el("p", { className: "aoci-intro" }, "没有读到索引提交，也没有 verify 记录：看不出这个仓库的认知是怎么长出来的（仓库可能没有 git 历史，或本机没有 git）。"));
				} else {
					const counts = points.map((point) => Number(point.count) || 0);
					const maxCount = Math.max.apply(null, counts.concat([1]));
					const minCount = Math.min.apply(null, counts);
					const span = Math.max(1, maxCount - minCount);
					const barHeight = (count) => 8 + Math.round(((Number(count) - minCount) / span) * 92);
					const source = evo.basis === "git" ? "git 索引提交" : "治理账本 verify 记录";

					body.push(el("div", { className: "aoci-cog-row", key: "evo-sum" },
						el("div", { className: "h" },
							el("span", { className: "aoci-k" }, "认知规模"),
							el("span", null, dash(growth.from) + " → " + dash(growth.to) + " 条"),
							el("span", { className: growth.delta >= 0 ? "aoci-ok" : "aoci-warn" }, sign(growth.delta)),
							el("span", { className: "aoci-spacer" }),
							el("span", { className: "aoci-mini" }, source)),
						el("div", { className: "f" },
							"窗口内 " + dash(growth.commitCount) + " 次索引提交 / " + dash(growth.days) + " 天 / 涉及 " + dash(growth.dirs) + " 个目录。柱子越低表示条目越少（条目减少常常是合并重复、提高密度，不一定是退步）。")));

					body.push(el("div", { className: "aoci-cog-chart", key: "chart" }, points.map((point, index) =>
						el("div", {
							className: "aoci-cog-chart-col",
							key: point.hash || "p" + index,
							title: (point.date ? isoMinute(point.date) + " " : "") + (point.subject || "") +
								" → " + point.count + " 条（＋" + Number(point.adds || 0) + " －" + Number(point.removes || 0) + "）",
						},
							el("i", { style: { height: barHeight(point.count) + "%" } })))));

					const oldestPoint = points[0];
					const newestPoint = points[points.length - 1];
					body.push(el("div", { className: "aoci-row", key: "chart-axis" },
						el("span", { className: "aoci-mini" }, (oldestPoint.date ? isoMinute(oldestPoint.date).slice(0, 10) : "最早") + " · " + oldestPoint.count + " 条"),
						el("span", { className: "aoci-spacer" }),
						el("span", { className: "aoci-mini" }, (newestPoint.date ? isoMinute(newestPoint.date).slice(0, 10) : "最新") + " · " + newestPoint.count + " 条")));

					const dirDelta = evo.dirDelta || [];
					body.push(el("div", { className: "aoci-sec", key: "sec-dir" }, "目录结构变化"));
					if (dirDelta.length === 0) {
						body.push(el("p", { className: "aoci-intro", key: "dir-none" }, "窗口内条目分布没有明显的目录级增减。"));
					} else {
						body.push(el("div", { className: "aoci-cog-table", key: "dir-table" },
							el("div", { className: "aoci-cog-trow", style: { fontWeight: "600" } },
								el("span", { style: { flex: "1" } }, "目录"),
								el("span", { style: { width: "70px", textAlign: "right" } }, "之前"),
								el("span", { style: { width: "70px", textAlign: "right" } }, "现在"),
								el("span", { style: { width: "70px", textAlign: "right" } }, "变化")),
							dirDelta.map((row) =>
								el("div", { className: "aoci-cog-trow", key: "dd-" + row.dir },
									el("span", { className: "aoci-cog-dir", style: { flex: "1" } }, row.dir === "." ? "（仓库根）" : row.dir),
									el("span", { style: { width: "70px", textAlign: "right" } }, String(row.from)),
									el("span", { style: { width: "70px", textAlign: "right" } }, String(row.to)),
									el("span", {
										style: { width: "70px", textAlign: "right" },
										className: row.delta >= 0 ? "aoci-ok" : "aoci-warn",
									}, sign(row.delta))))));
					}
					if (evo.dirDeltaFrom) {
						body.push(el("p", { className: "aoci-intro", key: "dir-note" },
							"「之前」是按当前条目分布倒推出来的窗口起点状态（对应提交 " + evo.dirDeltaFrom.hash + " 之前），不需要额外读历史文件。"));
					}

					body.push(el("div", { className: "aoci-sec", key: "sec-timeline" }, "逐次提交"));
					const recent = (data.recentCommits || []).slice(0, 12);
					body.push(el("div", { className: "aoci-cog-scroll", key: "timeline" }, recent.map((commit) =>
						el("div", { className: "aoci-cog-row", key: commit.hash + commit.date },
							el("div", { className: "h" },
								el("span", { className: "aoci-tag" }, commit.hash),
								el("span", { className: "aoci-k" }, isoMinute(commit.date)),
								el("span", { className: "aoci-name" }, commit.subject),
								el("span", { className: "aoci-spacer" }),
								el("span", { className: "aoci-mini" },
									"＋" + Number(commit.adds || 0) + " ～" + Number(commit.updates || 0) +
									" －" + Number(commit.removes || 0))),
							(commit.ops || []).slice(0, 4).map((op, index) =>
								el("div", {
									className: "f" + (op.kind === "add" ? " aoci-ok" : op.kind === "del" ? " aoci-bad" : ""),
									key: "op" + index,
								},
									(op.kind === "add" ? "＋ " : op.kind === "del" ? "－ " : "～ ") +
									(op.dir ? op.dir + "/" : "") + op.name +
									(op.tags ? "  [" + op.tags + "]" : "") +
									(op.before && (op.after || op.f) && op.before !== (op.after || op.f) ? "  " + op.before + " → " + (op.after || op.f) : "")))))));
				}
			}

			// —— AI 行动 ——————————————————————————————————————————————
			if (tab === "agent") {
				if (!ag.available) {
					body.push(el("p", { className: "aoci-intro" }, "没有读到 .aoci/ledger.jsonl：这个仓库还没跑过 AOCI 治理，或者账本被清理了。"));
				} else {
					const reads = ag.reads || {};
					const writes = ag.writes || {};
					const checks = ag.checks || {};
					const tiles = [
						{ k: "读过全量索引", v: dash(reads.overviews, " 次"), d: "≈" + fmt(reads.tokens) + " tokens 上下文" },
						{ k: "写入认知条目", v: dash(writes.entries, " 条"), d: writes.batches + " 个批次 · 移除 " + writes.removes + " 条" },
						{ k: "领取创作批次", v: dash(writes.maintains, " 次"), d: "收尾 " + writes.finalizes + " · 恢复 " + writes.recoveries },
						{ k: "治理检查", v: dash(checks.check, " 次"), d: "结构校验 " + checks.verify + " 次 · 最近 " + (checks.lastResult || "—") },
					];
					body.push(el("div", { className: "aoci-cog-cards", key: "tiles" }, tiles.map((tile) =>
						el("div", { className: "aoci-cog-card", key: tile.k },
							el("div", { className: "l" }, tile.k),
							el("div", { className: "v" }, tile.v),
							el("div", { className: "l" }, tile.d)))));

					const bySource = ag.bySource || {};
					const sourceKeys = Object.keys(bySource);
					const total = sourceKeys.reduce((sum, key) => sum + Number(bySource[key] || 0), 0);
					body.push(el("div", { className: "aoci-sec", key: "sec-src" }, "谁在动这个索引"));
					body.push(el("div", { className: "aoci-row", key: "src-bar" },
						el("span", { className: "aoci-mini" }, "agent"),
						el("span", { className: "aoci-cog-bar", style: { flex: "1" } },
							el("i", { style: { width: Math.max(2, pct(bySource.agent || 0, total) || 0) + "%" } })),
						el("span", { className: "aoci-mini" },
							fmt(bySource.agent || 0) + " 件（" + dash(pct(bySource.agent || 0, total), "%") + "）")));
					body.push(el("p", { className: "aoci-intro", key: "src-note" },
						"human " + fmt(bySource.human || 0) + " 件 · policy " + fmt(bySource.policy || 0) +
						" 件 · 共 " + fmt(total) + " 件，跨 " + dash(ag.spanDays) + " 天。" +
						"「agent」是模型自己发起的读写，「human」是人或脚本直接跑的 CLI。"));

					body.push(el("div", { className: "aoci-sec", key: "sec-ops" }, "按动作统计"));
					body.push(el("div", { className: "aoci-cog-table", key: "ops-table" },
						el("div", { className: "aoci-cog-trow", style: { fontWeight: "600" } },
							el("span", { style: { flex: "1" } }, "动作"),
							el("span", { style: { width: "80px", textAlign: "right" } }, "次数")),
						(ag.operations || []).slice(0, 10).map((row) =>
							el("div", { className: "aoci-cog-trow", key: "op-" + row.op },
								el("span", { style: { flex: "1" } }, row.label + "　"),
								el("span", { className: "aoci-mini", style: { width: "120px" } }, row.op),
								el("span", { style: { width: "80px", textAlign: "right" } }, fmt(row.count))))));

					body.push(el("div", { className: "aoci-sec", key: "sec-recent" }, "最近 40 件事"));
					body.push(el("div", { className: "aoci-cog-scroll", key: "recent" }, (ag.recent || []).map((row, index) =>
						el("div", { className: "aoci-cog-row", key: "ev" + index },
							el("div", { className: "h" },
								el("span", { className: "aoci-k" }, isoShort(row.ts)),
								el("span", { className: "aoci-tag" }, row.label),
								el("span", { className: "aoci-mini" }, row.source),
								el("span", { className: "aoci-spacer" }),
								row.result && row.result !== "ok" ? el("span", { className: "aoci-bad" }, row.result) : null),
							row.detail ? el("div", { className: "f" }, row.detail) : null))));
				}
			}

			// —— 读懂 AOCI ——————————————————————————————————————————————
			if (tab === "read") {
				const gloss = [
					{
						t: "AOCI 是什么",
						d: "仓库级「认知索引」：每个受管文件（或数据库表）一条 Entry，用标签 + F/R/A/S 记下它的职责、关系、契约和踩坑约束。目的是让下一个 AI 不用重读整个仓库就知道该动哪里、哪里不能动。",
					},
					{
						t: "三个卷各管什么",
						d: "aoci.txt 是根卷（Header/Meta 规则 + 各卷声明）；aoci.code.txt 是代码卷（逐文件条目）；aoci.meta.txt 是元卷（项目级共享规则与标签字典）。改索引通常只改代码卷里受影响的条目。",
					},
					{
						t: "Entry 的 F / R / A / S",
						d: "F 职责（这个对象干什么）；R 关系（它依赖/被谁依赖）；A 对外契约（怎么调用、参数与端点）；S 硬约束（非显然、写错会出事、只能从证据里读出来的知识）。S 的条数是索引价值的关键指标。",
					},
					{
						t: "标签怎么读",
						d: "compact 形式 A+B+C+[D]+E：A=分层、B=模块、C=重要度(9 最高)、E=规模(L 大 >400 行 … T 微 <100 行)，部分对象多一位 D。真实仓库里绝大多数是 4 位，第 4 位是规模不是重要度。",
					},
					{
						t: "aligned / 漂移 / 基线",
						d: "baseline 记录每个受管源文件的内容指纹；源文件变了而索引没跟上就叫 drift（missing/orphan/stale/unbaselined）。maintain 领批次 → update_entry 写条目 → verify/check 通过后才是 aligned。",
					},
				];
				body.push(el("div", { className: "aoci-cog-cards", style: { gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }, key: "gloss" },
					gloss.map((item) => el("div", { className: "aoci-cog-card", key: item.t },
						el("div", { className: "v", style: { fontSize: "13px" } }, item.t),
						el("div", { className: "l" }, item.d)))));

				const sample = data.sampleEntry;
				body.push(el("div", { className: "aoci-sec", key: "sec-sample" }, "看一条真实条目"));
				if (!sample) {
					body.push(el("p", { className: "aoci-intro", key: "s-none" }, "索引里还没有可展示的条目。"));
				} else {
					const decoded = sample.decoded || { parts: [] };
					const rows = [["F 职责", sample.f], ["R 关系", sample.r], ["A 契约", sample.a], ["S 约束", sample.s]];
					body.push(el("div", { className: "aoci-cog-row", key: "sample" },
						el("div", { className: "h" },
							el("span", { className: "aoci-tag" }, sample.tags || ""),
							el("span", { className: "aoci-name" }, (sample.dir ? sample.dir + "/" : "") + sample.name),
							el("span", { className: "aoci-spacer" }),
							el("span", { className: "aoci-mini" }, sample.domain === "database" ? "数据库表" : "代码文件")),
						decoded.parts.map((part) => el("span", { className: "aoci-chip", key: "chip-" + part.letter },
							part.letter + "=" + part.code + " " + part.name + "：" + part.label)),
						rows.map((pair) => el("div", { className: "f", key: "row-" + pair[0] },
							el("b", null, pair[0] + "　"),
							String(pair[1] || "—")))));
				}

				const dict = data.tagDict && data.tagDict.code ? data.tagDict.code : {};
				const letters = Object.keys(dict);
				if (letters.length > 0) {
					body.push(el("div", { className: "aoci-sec", key: "sec-dict" }, "本仓库的标签字典（来自 aoci.meta.txt）"));
					body.push(el("div", { className: "aoci-cog-scroll", key: "dict" }, letters.map((letter) => {
						const group = dict[letter] || {};
						const codes = Object.keys(group.map || {});
						return el("div", { className: "aoci-cog-row", key: "dict-" + letter },
							el("div", { className: "h" },
								el("span", { className: "aoci-tag" }, letter),
								el("span", { className: "aoci-k" }, group.name || letter),
								el("span", { className: "aoci-spacer" }),
								el("span", { className: "aoci-mini" }, codes.length + " 个取值")),
							el("div", { className: "f" },
								codes.map((code) => el("span", { className: "aoci-chip", key: code }, code + " " + group.map[code]))));
					})));
				}

				const rules = data.rules || {};
				const ruleKeys = Object.keys(rules).filter((key) => /标签|Tag|FRAS|S配额|Object-Kinds/i.test(key));
				if (ruleKeys.length > 0) {
					body.push(el("div", { className: "aoci-sec", key: "sec-rules" }, "写作规则（来自根卷 Header/Meta）"));
					body.push(el("div", { className: "aoci-cog-scroll", key: "rules" }, ruleKeys.map((key) =>
						el("div", { className: "aoci-cog-row", key: "rule-" + key },
							el("div", { className: "h" }, el("span", { className: "aoci-k" }, key)),
							el("div", { className: "f" }, rules[key])))));
				}
			}

			// —— 档案 ——————————————————————————————————————————————
			if (tab === "archive") {
				const archiveTabs = [
					["ledger", "变更账本"], ["rules", "开发须知"], ["map", "认知地图"],
					["health", "健康时间线"], ["assets", "资产清单"],
				];
				body.push(el("div", { className: "aoci-cog-sub", key: "archive-tabs" },
					archiveTabs.map((pair) => el("button", {
						key: pair[0],
						className: archive === pair[0] ? "active" : "",
						onClick: () => setArchive(pair[0]),
					}, pair[1]))));

				if (archive === "ledger") {
					const commits = data.recentCommits || [];
					if (commits.length === 0) {
						body.push(el("p", { className: "aoci-intro" }, "没有读到 aoci.code.txt 的提交记录（仓库可能未初始化 git，或本机没有 git）。"));
					}
					for (const commit of commits) {
						body.push(el("div", { className: "aoci-cog-row", key: commit.hash + commit.date },
							el("div", { className: "h" },
								el("span", { className: "aoci-tag" }, commit.hash),
								el("span", { className: "aoci-k" }, isoMinute(commit.date)),
								el("span", { className: "aoci-name" }, commit.subject),
								el("span", { className: "aoci-spacer" }),
								el("span", { className: "aoci-mini" },
									"＋" + Number(commit.adds || 0) + " ～" + Number(commit.updates || 0) +
									" －" + Number(commit.removes || 0))),
							(commit.ops || []).map((op, index) =>
								el("div", {
									className: "f" + (op.kind === "add" ? " aoci-ok" : op.kind === "del" ? " aoci-bad" : ""),
									key: String(index),
								},
									(op.kind === "add" ? "＋ " : op.kind === "del" ? "－ " : "～ ") +
									(op.dir ? op.dir + "/" : "") + op.name +
									(op.tags ? "  [" + op.tags + "]" : "") +
									(op.f ? "  " + op.f : "") +
									(op.before && op.f && op.before !== op.f ? "  ← 原：" + op.before : "")))));
					}
				}

				if (archive === "rules") {
					const constraints = data.constraints || [];
					const needle = q.trim().toLowerCase();
					const filtered = needle
						? constraints.filter((row) => (row.id + " " + row.tags + " " + row.s).toLowerCase().indexOf(needle) >= 0)
						: constraints;
					const groups = new Map();
					for (const row of filtered) {
						const key = row.dir || ".";
						if (!groups.has(key)) groups.set(key, []);
						groups.get(key).push(row);
					}
					body.push(el("div", { className: "aoci-subbar" },
						el("input", {
							className: "aoci-input",
							placeholder: "搜索文件路径 / 约束内容 / 标签…",
							value: q,
							onChange: (event) => setQ(event.target.value),
							style: { flex: "1", minWidth: "160px" },
						}),
						el("span", { className: "aoci-mini" }, filtered.length + " / " + constraints.length)));
					let index = 0;
					for (const pair of groups.entries()) {
						const dir = pair[0];
						const rows = pair[1];
						const open = openDirs[dir] === undefined ? (needle !== "" || index < 3) : openDirs[dir];
						index += 1;
						body.push(el("div", { className: "aoci-cog-row", key: "dir-" + dir },
							el("div", {
								className: "h",
								style: { cursor: "pointer" },
								onClick: () => setOpenDirs(Object.assign({}, openDirs, { [dir]: !open })),
							},
								el("span", { className: "aoci-k" }, open ? "▾" : "▸"),
								el("span", { className: "aoci-cog-dir" }, dir === "." ? "（仓库根）" : repo + "/" + dir),
								el("span", { className: "aoci-mini" }, rows.length + " 条约束")),
							open
								? rows.map((row) =>
									el("div", { className: "f", key: row.id },
										el("span", { className: "aoci-tag" }, "[" + row.tags + "]"),
										el("span", { className: "aoci-name" }, " " + row.name + "  "),
										el("span", null, row.s)))
								: null));
					}
					if (filtered.length === 0) body.push(el("p", { className: "aoci-intro" }, "没有匹配的约束。"));
				}

				if (archive === "map") {
					const dirs = data.dirs || [];
					const maxCount = dirs.reduce((best, row) => Math.max(best, row.count), 1);
					body.push(el("div", { className: "aoci-cog-table" },
						el("div", { className: "aoci-cog-trow", style: { fontWeight: "600" } },
							el("span", { style: { flex: "1" } }, "目录"),
							el("span", { style: { width: "42px", textAlign: "right" } }, "条目"),
							el("span", { style: { width: "110px" } }, "占比"),
							el("span", { style: { width: "66px", textAlign: "right" } }, "S 覆盖"),
							el("span", { style: { width: "58px", textAlign: "right" } }, "C9")),
						dirs.map((row) =>
							el("div", { className: "aoci-cog-trow", key: row.dir },
								el("span", { className: "aoci-cog-dir", style: { flex: "1" } }, row.dir === "." ? "（仓库根）" : row.dir),
								el("span", { style: { width: "42px", textAlign: "right" } }, String(row.count)),
								el("span", { className: "aoci-cog-bar", style: { width: "110px" } },
									el("i", { style: { width: Math.max(4, Math.round((row.count / maxCount) * 100)) + "%" } })),
								el("span", { style: { width: "66px", textAlign: "right" } }, String(row.sCount)),
								el("span", { style: { width: "58px", textAlign: "right" } }, String(row.c9))))));
				}

				if (archive === "health") {
					const verifies = data.verifies || [];
					if (verifies.length === 0) body.push(el("p", { className: "aoci-intro" }, "还没有 verify 记录（.aoci/verify_history 为空）。"));
					body.push(el("div", { className: "aoci-timeline" },
						verifies.map((row) =>
							el("div", { className: "aoci-row", key: row.file },
								el("span", { className: "aoci-dot" }, "●"),
								el("span", { className: "aoci-k" }, stampFull(row.time)),
								el("span", null, row.result),
								el("span", { className: "aoci-mini" }, row.composite ? row.composite.slice(0, 12) + "…" : "")))));
				}

				if (archive === "assets") {
					const assets = data.assets || [];
					body.push(el("div", { className: "aoci-cog-table" },
						el("div", { className: "aoci-cog-trow", style: { fontWeight: "600" } },
							el("span", { style: { width: "150px" } }, "路径"),
							el("span", { style: { flex: "1" } }, "用途"),
							el("span", { style: { width: "80px", textAlign: "right" } }, "大小"),
							el("span", { style: { width: "120px", textAlign: "right" } }, "最后写入")),
						assets.map((row) =>
							el("div", { className: "aoci-cog-trow", key: row.path },
								el("span", { className: "aoci-cog-dir", style: { width: "150px" } }, row.path),
								el("span", { style: { flex: "1" } }, row.use),
								el("span", { style: { width: "80px", textAlign: "right" } }, row.exists ? bytes(row.size) : "缺失"),
								el("span", { className: "aoci-mini", style: { width: "120px", textAlign: "right" } }, row.mtime ? stampFull(row.mtime) : "—")))));
				}
			}

			return el("div", null,
				(data.degraded
					? el("div", { className: "aoci-card" },
						el("p", { className: "aoci-intro" }, String(data.reason || "治理快照不可用：覆盖/预算/对齐等指标暂缺（不传 bin 参数时会出现）。")))
					: null),
				(data.evolution === undefined || data.agent === undefined
					? el("div", { className: "aoci-card" },
						el("p", { className: "aoci-intro" },
							"宿主半还是旧版：返回数据里没有演进与账本字段，所以「演进」「AI 行动」暂时是空的。重启 DSH 让插件重新加载，再刷新本页即可。"))
					: null),
				el("div", { className: "aoci-card" },
					el("div", { className: "aoci-row" },
						el("h4", { style: { margin: 0 } }, "这个仓库的 AOCI 认知"),
						el("span", { className: "aoci-spacer" }),
						el("button", { className: "aoci-btn", disabled: busy, onClick: fetchData }, busy ? "刷新中…" : "刷新")),
					el("p", { className: "aoci-intro" },
						"只读视图：解析 aoci.txt / aoci.code.txt / aoci.meta.txt、git log -p、.aoci/ledger.jsonl 与 .aoci/verify_history，不修改任何 AOCI 资产。"),
					el("div", { className: "aoci-cog-sub" },
						tabs.map((pair) => el("button", {
							key: pair[0],
							className: tab === pair[0] ? "active" : "",
							onClick: () => setTab(pair[0]),
						}, pair[1]))),
					body));
		}

		function validationLine(file) {
			const v = file && file.validation ? file.validation : null;
			if (!v) return "";
			if (v.ok) {
				const stats = v.stats || {};
				return "结构校验通过（条目 " + String(stats.entries || 0) + " · 卷 " + String(stats.volumes || 0) + " · 字典 " + String(stats.dictionaries || 0) + "）";
			}
			return "结构校验未通过：" + (v.errors || []).join("；");
		}

		/**
		 * 索引文件管控：aoci.txt / aoci.meta.txt / aoci.code.txt 的可视化编辑。
		 *
		 * 纯前端组件：数据与写入都走宿主半 /aoci-panel/assets（GET 读取 + POST 保存）
		 * 与 /aoci-panel/assets/restore（备份恢复）。写入前宿主侧会做结构校验与 CAS，
		 * 失败不落盘；成功则在 .aoci/ 留时间戳备份，可一键回滚。
		 */
		function IndexAssetsView(props) {
			const repo = props && props.repo ? String(props.repo) : "";
			const onChanged = props && typeof props.onChanged === "function" ? props.onChanged : null;
			const el = react.createElement;
			const [data, setData] = react.useState(null);
			const [busy, setBusy] = react.useState(false);
			const [err, setErr] = react.useState("");
			const [note, setNote] = react.useState("");
			const [active, setActive] = react.useState("");
			const [draft, setDraft] = react.useState("");
			const [base, setBase] = react.useState("");
			const [backup, setBackup] = react.useState("");
			const [saving, setSaving] = react.useState(false);
			const [loadedRepo, setLoadedRepo] = react.useState("");

			function fileOf(list, name) {
				const files = list || [];
				for (let i = 0; i < files.length; i += 1) if (files[i].name === name) return files[i];
				return files[0] || null;
			}

			function adopt(file) {
				if (!file) return;
				setActive(file.name);
				setDraft(file.content || "");
				setBase(file.content || "");
				setBackup((file.backups || [])[0] || "");
			}

			function load() {
				if (!repo) return;
				setBusy(true);
				setErr("");
				api("/aoci-panel/assets", { repo })
					.then((res) => {
						setBusy(false);
						if (!res || res.error) {
							setErr(String((res && res.error) || "空响应"));
							return;
						}
						setData(res);
						adopt(fileOf(res.files, active));
					})
					.catch((error) => {
						setBusy(false);
						setErr(String(error && error.message ? error.message : error));
					});
			}

			// 只在仓库切换时重新取数：否则编辑中的草稿会被一次无谓的刷新覆盖。
			react.useEffect(() => {
				if (loadedRepo === repo) return;
				setLoadedRepo(repo);
				setData(null);
				setActive("");
				setDraft("");
				setBase("");
				load();
			}, [repo]);

			const files = (data && data.files) || [];
			const file = fileOf(files, active);
			const dirty = file !== null && draft !== (file.content || "");
			const valid = file && file.validation ? file.validation : null;

			function applyResult(res, okText) {
				setSaving(false);
				if (!res || res.ok !== true) {
					setErr(String((res && res.error) || "操作失败"));
					if (res && res.validation) setNote(validationLine(res));
					return;
				}
				setNote(okText(res));
				load();
				if (onChanged) onChanged();
			}

			function save() {
				if (!file || saving) return;
				setSaving(true);
				setErr("");
				setNote("");
				postApi("/aoci-panel/assets", {
					repo,
					name: file.name,
					content: draft,
					expectedSha256: file.sha256 || "",
				})
					.then((res) => applyResult(res, (ok) => "已保存 " + file.name + "（" + String(ok.bytes) + " B，旧内容已备份）" + (ok.hint ? " · " + ok.hint : "")))
					.catch((error) => {
						setSaving(false);
						setErr(String(error && error.message ? error.message : error));
					});
			}

			function restore() {
				if (!file || !backup || saving) return;
				const sure = typeof window !== "undefined" && typeof window.confirm === "function"
					? window.confirm("用备份 " + backup + " 覆盖当前 " + file.name + "？当前内容会先另存一份备份。")
					: true;
				if (!sure) return;
				setSaving(true);
				setErr("");
				setNote("");
				postApi("/aoci-panel/assets/restore", { repo, name: file.name, backup })
					.then((res) => applyResult(res, () => "已从备份恢复 " + file.name + "：" + backup))
					.catch((error) => {
						setSaving(false);
						setErr(String(error && error.message ? error.message : error));
					});
			}

			if (!repo) {
				return el("div", { className: "aoci-card" },
					el("h4", null, "索引文件"),
					el("p", { className: "aoci-intro" }, "先在「多工作区」或「单仓库」里选一个仓库，再在这里查看、编辑、备份与恢复 AOCI 的三个受管索引文件。"));
			}

			const kids = [];
			kids.push(el("div", { className: "aoci-card", key: "head" },
				el("div", { className: "aoci-row" },
					el("h4", { style: { margin: 0 } }, "索引文件管控"),
					el("span", { className: "aoci-spacer" }),
					el("button", { className: "aoci-btn", disabled: busy || saving, onClick: load }, busy ? "读取中…" : "重新载入")),
				el("p", { className: "aoci-intro" }, "aoci.txt（根清单）、aoci.meta.txt（标签字典）、aoci.code.txt（代码卷）是 AOCI 的正式受管资产。这里可直接编辑保存：写入前做结构校验，旧内容备份到 .aoci/<文件名>.<时间戳>.bak，可随时恢复。"),
				err ? el("div", { className: "aoci-banner bad" }, err) : null,
				note ? el("div", { className: "aoci-banner" }, note) : null));

			if (busy && data === null) {
				kids.push(el("div", { className: "aoci-empty", key: "loading" }, "正在读取索引文件…"));
			}

			if (data !== null) {
				kids.push(el("div", { className: "aoci-asset-tabs", key: "tabs" },
					files.map((item) =>
						el("button", {
							key: item.name,
							className: "aoci-asset-tab" + (item.name === active ? " active" : ""),
							onClick: () => {
								adopt(item);
								setErr("");
								setNote("");
							},
						},
							item.label,
							el("span", { className: "aoci-mini" }, item.exists ? " " + String(item.bytes) + "B" : " 缺失"),
							item.validation && !item.validation.ok ? el("span", { className: "aoci-bad" }, " ⚠") : null))));

				if (file === null) {
					kids.push(el("div", { className: "aoci-empty", key: "nofile" }, "没有可读取的索引文件。"));
				} else {
					const metas = [file.name, String(file.lines) + " 行", bytes(file.bytes), "EOL=" + String(file.eol || "none"), "sha=" + shortHash(file.sha256 || "")];
					if (file.modifiedAt) metas.push("修改 " + stampFull(file.modifiedAt));
					kids.push(el("div", { className: "aoci-asset-meta", key: "meta" },
						metas.map((text, index) => el("span", { key: "m" + String(index) }, text)),
						dirty ? el("span", { className: "aoci-warn" }, "● 有未保存修改") : el("span", { className: "aoci-ok" }, "✓ 已与磁盘一致")));
					if (valid) {
						kids.push(el("div", { className: valid.ok ? "aoci-asset-ok" : "aoci-asset-bad", key: "valid" },
							validationLine(file),
							(valid.warnings || []).length > 0 ? " · 警告：" + (valid.warnings || []).join("；") : "",
							valid.ok && valid.stats && valid.stats.dirs ? " · 目录 " + String(Object.keys(valid.stats.dirs).length) + " 个" : ""));
					}
					kids.push(el("textarea", {
						key: "editor",
						className: "aoci-asset-editor",
						spellCheck: false,
						value: draft,
						disabled: saving,
						onChange: (event) => setDraft(event.target.value),
					}));
					kids.push(el("div", { className: "aoci-row", key: "actions" },
						el("button", { className: "aoci-btn", disabled: !dirty || saving, onClick: save }, saving ? "保存中…" : "保存"),
						el("button", { className: "aoci-btn", disabled: !dirty || saving, onClick: () => setDraft(base) }, "放弃修改"),
						el("span", { className: "aoci-spacer" }),
						el("span", { className: "aoci-mini" }, "备份"),
						el("select", {
							className: "aoci-select",
							value: backup,
							onChange: (event) => setBackup(event.target.value),
						}, (file.backups || []).length === 0
							? el("option", { value: "" }, "暂无备份")
							: (file.backups || []).map((name) => el("option", { key: name, value: name }, name))),
						el("button", { className: "aoci-btn", disabled: !backup || saving, onClick: restore }, "从备份恢复")));
					kids.push(el("p", { className: "aoci-mini", key: "foot" }, "保存会归一为 LF 行尾并做结构校验，校验失败不会落盘；若文件已被 aoci 或别的编辑器改动，保存会被拒绝（sha 不一致），请先「重新载入」。"));
				}
			}

			return el("div", null, kids);
		}

		/**
		 * 工作区总览看板（注册在 settings.section）：一屏回答四个问题——
		 * 哪些工作区有 AOCI 索引、谁已对齐、谁有事要处理、全仓一共记住了多少。
		 *
		 * 数据来自 GET /aoci-panel/dashboard（宿主深查询 + lib/viz.js 聚合，只读）；
		 * 选中某一行时再按需拉 /aoci-panel/cognition 显示该仓库的覆盖 / 增长 / 目录细节。
		 */
		/** 极简 SVG 图表：零依赖，颜色全部走主题令牌。 */
		function chartColor(tone) {
			if (tone === "ok" || tone === "aligned") return "var(--dsw-alias-state-success-primary)";
			if (tone === "warn" || tone === "attention") return "var(--dsw-alias-state-warn-primary)";
			if (tone === "bad" || tone === "missing") return "var(--dsw-alias-state-error-primary)";
			return "var(--dsw-alias-border-l2)";
		}

		function Donut(props) {
			const items = (props.items || []).filter((item) => Number(item.value) > 0);
			const size = props.size || 120;
			const thick = props.thickness || 14;
			const radius = (size - thick) / 2;
			const circumference = 2 * Math.PI * radius;
			const total = items.reduce((sum, item) => sum + Number(item.value || 0), 0);
			const divisor = total || 1;
			let offset = 0;
			return react.createElement("svg", { width: size, height: size, viewBox: "0 0 " + size + " " + size, className: "aoci-donut-svg", role: "img" },
				react.createElement("circle", { cx: size / 2, cy: size / 2, r: radius, fill: "none", stroke: "var(--dsw-alias-bg-layer-2)", strokeWidth: thick }),
				items.map((item) => {
					const len = (Number(item.value) / divisor) * circumference;
					const node = react.createElement("circle", {
						key: item.key || item.label,
						cx: size / 2,
						cy: size / 2,
						r: radius,
						fill: "none",
						stroke: item.color || chartColor(item.tone),
						strokeWidth: thick,
						strokeDasharray: len.toFixed(2) + " " + Math.max(0, circumference - len).toFixed(2),
						strokeDashoffset: (-offset).toFixed(2),
						transform: "rotate(-90 " + size / 2 + " " + size / 2 + ")",
					});
					offset += len;
					return node;
				}),
				react.createElement("text", { x: size / 2, y: size / 2 + 2, textAnchor: "middle", fill: "var(--dsw-alias-label-primary)", fontSize: 21, fontWeight: 650 },
					props.center === undefined ? String(total) : String(props.center)),
				props.caption
					? react.createElement("text", { x: size / 2, y: size / 2 + 17, textAnchor: "middle", fill: "var(--dsw-alias-label-secondary)", fontSize: 10 }, props.caption)
					: null);
		}

		function Ring(props) {
			const pct = Number(props.pct);
			const size = props.size || 86;
			const thick = props.thickness || 9;
			const radius = (size - thick) / 2;
			const circumference = 2 * Math.PI * radius;
			const safe = isFinite(pct) ? Math.max(0, Math.min(100, pct)) : null;
			const len = safe === null ? 0 : (safe / 100) * circumference;
			const color = safe === null
				? "var(--dsw-alias-border-l2)"
				: safe >= 80
					? "var(--dsw-alias-state-success-primary)"
					: safe >= 50
						? "var(--dsw-alias-state-warn-primary)"
						: "var(--dsw-alias-state-error-primary)";
			return react.createElement("div", { className: "aoci-ring" },
				react.createElement("svg", { width: size, height: size, viewBox: "0 0 " + size + " " + size, role: "img" },
					react.createElement("circle", { cx: size / 2, cy: size / 2, r: radius, fill: "none", stroke: "var(--dsw-alias-bg-layer-2)", strokeWidth: thick }),
					react.createElement("circle", {
						cx: size / 2, cy: size / 2, r: radius, fill: "none", stroke: color, strokeWidth: thick,
						strokeDasharray: len.toFixed(2) + " " + Math.max(0, circumference - len).toFixed(2),
						strokeLinecap: "round",
						transform: "rotate(-90 " + size / 2 + " " + size / 2 + ")",
					}),
					react.createElement("text", { x: size / 2, y: size / 2 + 4, textAnchor: "middle", fill: "var(--dsw-alias-label-primary)", fontSize: 16, fontWeight: 600 },
						safe === null ? "—" : safe.toFixed(0) + "%")),
				props.label ? react.createElement("div", { className: "aoci-ring-l" }, props.label) : null);
		}

		function Bars2(props) {
			const rows = props.rows || [];
			const max = props.max || rows.reduce((value, row) => Math.max(value, Number(row.value) || 0), 0) || 1;
			return react.createElement("div", { className: "aoci-bars2" },
				rows.length === 0
					? react.createElement("div", { className: "aoci-viz-note" }, props.empty || "暂无数据")
					: rows.map((row, index) => react.createElement("div", {
						key: row.key || row.label + index,
						className: "aoci-bar2" + (props.onRow ? " click" : ""),
						title: row.title || row.label,
						onClick: props.onRow ? () => props.onRow(row) : undefined,
					},
						react.createElement("div", { className: "lb" }, row.label),
						react.createElement("div", { className: "tr" }, react.createElement("i", {
							className: row.tone && row.tone !== "brand" ? row.tone : "",
							style: { width: Math.max(0, Math.min(100, ((Number(row.value) || 0) / max) * 100)) + "%" },
						})),
						react.createElement("div", { className: "vv" }, row.right === undefined ? String(row.value) : row.right))));
		}

		function Sparkline(props) {
			const points = (props.points || []).map(Number).filter((value) => isFinite(value));
			if (points.length < 2) {
				return react.createElement("div", { className: "aoci-viz-note" }, props.empty || "数据点不足，暂无趋势");
			}
			const w = 100;
			const h = 30;
			const min = Math.min.apply(null, points);
			const max = Math.max.apply(null, points);
			const span = max - min || 1;
			const d = points.map((value, index) =>
				(index === 0 ? "M" : "L") + ((index / (points.length - 1)) * w).toFixed(2) + " " + (h - ((value - min) / span) * (h - 6) - 3).toFixed(2)).join(" ");
			return react.createElement("svg", { className: "aoci-spark", viewBox: "0 0 100 30", preserveAspectRatio: "none", role: "img" },
				react.createElement("path", { d, fill: "none", stroke: "var(--dsw-alias-brand-primary)", strokeWidth: "1.6" }));
		}

		function WorkspaceDashboard(props) {
			const el = react.createElement;
			const [data, setData] = react.useState(null);
			const [busy, setBusy] = react.useState(true);
			const [err, setErr] = react.useState("");
			const [q, setQ] = react.useState("");
			const [bin, setBin] = react.useState("");
			const [sel, setSel] = react.useState("");
			const [detail, setDetail] = react.useState(null);
			const [detailBusy, setDetailBusy] = react.useState(false);
			const [detailErr, setDetailErr] = react.useState("");
			const [batchOpen, setBatchOpen] = react.useState(false);
			const dash = (value, suffix) => (value === null || value === undefined || value === "" ? "—" : String(value) + (suffix || ""));

			function load(nextBin, force) {
				setBusy(true);
				setErr("");
				api("/aoci-panel/dashboard", {
					sessionId: (props && (props.sessionId || (props.session && props.session.id))) || "",
					binDir: (props && props.binDir) || "",
					bin: nextBin || "",
					force: force ? "1" : "",
				}).then((res) => {
					setBusy(false);
					if (!res || res.error) {
						setErr(String((res && res.error) || "读取工作区看板失败"));
						return;
					}
					setData(res);
				}).catch((error) => {
					setBusy(false);
					setErr(String(error && error.message ? error.message : error));
				});
			}

			react.useEffect(() => {
				load("");
			}, []);

			function openDetail(row) {
				if (!row || !row.path) return;
				setSel(row.path);
				setDetail(null);
				setDetailErr("");
				setDetailBusy(true);
				api("/aoci-panel/cognition", { repo: row.path, bin: bin || "", binDir: (props && props.binDir) || "" })
					.then((res) => {
						setDetailBusy(false);
						if (!res || res.error) {
							setDetailErr(String((res && res.error) || "读取该仓库认知数据失败"));
							return;
						}
						setDetail(res);
					}).catch((error) => {
						setDetailBusy(false);
						setDetailErr(String(error && error.message ? error.message : error));
					});
			}

			const head = el("div", { className: "aoci-top" },
				el("div", null,
					el("div", { className: "aoci-top-title" }, "AOCI 全工作区管理"),
					el("div", { className: "aoci-top-sub" }, "这里统一管理所有 DSH 工作区；会话里的「AOCI」页签只显示当前工作区。点图表或表格行看仓库细节")),
				el("span", { className: "aoci-spacer" }),
				el("button", { className: "aoci-btn", onClick: () => setBatchOpen((prev) => !prev), disabled: busy },
					batchOpen ? "收起批量初始化" : "批量初始化"),
				data && (data.bins || []).length > 1
					? el("select", { className: "aoci-select", value: bin, onChange: (event) => { const next = event.target.value; setBin(next); load(next, true); } },
						(data.bins || []).map((item) => el("option", { key: item.path, value: item.path }, item.name)))
					: null,
				el("button", { className: "aoci-btn", onClick: () => load(bin, true), disabled: busy }, busy ? "刷新中…" : "刷新"),
				data ? el("span", { className: "aoci-mini" }, "数据时间 " + stamp(data.generatedAt)) : null);

			if (busy && !data) {
				return el("div", { className: "aoci-content" }, head, el("div", { className: "aoci-emptybox" }, "正在读取工作区看板…"));
			}
			if (!data) {
				return el("div", { className: "aoci-content" }, head, err ? el("div", { className: "aoci-banner bad" }, err) : null, el("div", { className: "aoci-emptybox" }, "暂无数据"));
			}

			const totals = data.totals || {};
			const buckets = data.stateBuckets || [];
			const donutItems = buckets.map((bucket) => ({
				key: bucket.key,
				label: bucket.label,
				value: bucket.count,
				tone: bucket.key === "aligned" ? "ok" : bucket.key === "attention" ? "warn" : bucket.key === "missing" ? "bad" : "muted",
			}));
			const kpi = (key, label, value, detailText) =>
				el("div", { className: "aoci-kpi", key },
					el("div", { className: "k" }, label),
					el("div", { className: "v" }, value),
					el("div", { className: "d" }, detailText));

			const kpis = el("div", { className: "aoci-kpis" },
				kpi("ws", "工作区", dash(totals.indexed) + " / " + dash(totals.all), totals.missing ? totals.missing + " 个未建索引" : "全部已建索引"),
				kpi("al", "已对齐", dash(totals.aligned), totals.attention ? "需处理 " + totals.attention + " 个" : "无待处理项"),
				kpi("en", "认知条目", dash(totals.entries), "覆盖 " + dash(totals.coveragePct, "%")),
				kpi("sp", "带 S 约束", dash(totals.sPresent) + " / " + dash(totals.sources), "约束覆盖 " + (totals.sources ? Math.round((totals.sPresent / totals.sources) * 100) + "%" : "—")),
				kpi("bg", "索引预算", typeof totals.budgetTokens === "number" && typeof totals.budgetTarget === "number"
					? (totals.budgetTokens / 1000).toFixed(1) + "K / " + (totals.budgetTarget / 1000).toFixed(0) + "K"
					: "—",
					"已用 " + dash(totals.budgetPct, "%")),
				kpi("bd", "MCP 绑定", dash(totals.bindings), totals.conflicts ? "serverName 冲突 " + totals.conflicts + " 个" : "无冲突"));

			const rowsAll = data.rows || [];
			const health = el("div", { className: "aoci-chart", key: "health" },
				el("div", { className: "aoci-chart-h" }, el("b", null, "工作区健康"), el("span", null, dash(totals.indexed) + " 已建索引 · " + dash(totals.missing) + " 未建")),
				el("div", { className: "aoci-donut" },
					el(Donut, { items: donutItems, size: 124, thickness: 15, center: totals.all || 0, caption: "工作区" }),
					el("div", { className: "aoci-legend" },
						donutItems.map((item) => el("div", { key: item.key },
							el("i", { className: item.tone === "ok" ? "ok" : item.tone === "warn" ? "warn" : item.tone === "bad" ? "bad" : "" }),
							el("span", null, item.label),
							el("span", { className: "n" }, String(item.value)))))),
				el("div", { className: "aoci-legend-row" },
					el("span", null, "对齐率 " + (totals.indexed ? Math.round((Number(totals.aligned || 0) / totals.indexed) * 100) + "%" : "—")),
					el("span", null, "待处理 " + dash(totals.attention))));

			const entryRows = (data.bars || []).map((item) => ({ key: item.path || item.id, label: item.title, title: item.path, value: Number(item.entries) || 0, tone: item.tone, right: dash(item.entries), raw: item }));
			const entryChart = el("div", { className: "aoci-chart", key: "entries" },
				el("div", { className: "aoci-chart-h" }, el("b", null, "认知条目分布"), el("span", null, "Top " + entryRows.length + " · 条形 = 条目数")),
				el(Bars2, { rows: entryRows, onRow: (row) => openDetail(row.raw), empty: "还没有任何工作区建立索引。" }));

			const coverageRows = rowsAll
				.filter((row) => row.hasIndex && typeof row.coveragePct === "number")
				.slice()
				.sort((a, b) => Number(b.coveragePct) - Number(a.coveragePct))
				.slice(0, 8)
				.map((row) => ({ key: row.path, label: row.title, title: row.path, value: Number(row.coveragePct) || 0, tone: row.stateTone, right: row.coveragePct + "%", raw: row }));
			const coverageChart = el("div", { className: "aoci-chart", key: "coverage" },
				el("div", { className: "aoci-chart-h" }, el("b", null, "覆盖率"), el("span", null, "条目 / 受管源文件")),
				el(Bars2, { rows: coverageRows, max: 100, onRow: (row) => openDetail(row.raw), empty: "还没有可比较的仓库。" }));

			const issuesCard = el("div", { className: "aoci-chart", key: "issues" },
				el("div", { className: "aoci-chart-h" }, el("b", null, "需处理"), el("span", null, (data.issues || []).length + " 项")),
				(data.issues || []).length === 0
					? el("div", { className: "aoci-viz-note" }, "全部已建索引的工作区都已对齐，没有待处理项。")
					: el("div", { className: "aoci-viz-issues" },
						(data.issues || []).map((item) => el("div", { className: "aoci-viz-issue", key: item.path || item.id },
							el(Chip, { tone: item.tone || "warn" }, item.stateLabel || "待处理"),
							el("div", { className: "t" }, item.title),
							el("div", { className: "r" }, item.reason)))));

			const needle = q.trim().toLowerCase();
			const rows = rowsAll.filter((row) => !needle || (row.title + " " + row.path + " " + row.project).toLowerCase().indexOf(needle) >= 0);
			const table = el("div", { className: "aoci-card", key: "table" },
				el("h4", null, "工作区明细"),
				el("div", { className: "aoci-row", style: { marginBottom: "8px" } },
					el("input", {
						className: "aoci-input",
						style: { flex: "1" },
						placeholder: "按名称 / 路径 / 项目筛选…",
						value: q,
						onChange: (event) => setQ(event.target.value),
					})),
				el("div", { className: "aoci-table2" },
					el("div", { className: "aoci-tr2 head" },
						el("div", null, "工作区"),
						el("div", null, "状态"),
						el("div", { className: "aoci-viz-num" }, "条目"),
						el("div", { className: "aoci-viz-num" }, "覆盖"),
						el("div", { className: "aoci-viz-num" }, "S"),
						el("div", { className: "aoci-viz-num" }, "最后校验")),
					rows.length === 0
						? el("div", { className: "aoci-viz-empty" }, "没有匹配的工作区")
						: rows.map((row) => el("div", {
							key: row.path,
							className: "aoci-tr2" + (sel === row.path ? " sel" : ""),
							onClick: () => openDetail(row),
						},
							el("div", null,
								el("div", { className: "aoci-viz-name" }, row.title, row.isSession ? el("span", { className: "aoci-chip" }, "本会话") : null),
								el("div", { className: "aoci-viz-path" }, row.path)),
							el("div", null, el(Chip, { tone: row.stateTone }, row.stateLabel)),
							el("div", { className: "aoci-viz-num" }, dash(row.entries)),
							el("div", { className: "aoci-viz-num" }, dash(row.coveragePct, "%")),
							el("div", { className: "aoci-viz-num" }, dash(row.sPresent)),
							el("div", { className: "aoci-viz-num" }, row.lastVerify ? isoShort(row.lastVerify) : "—")))));

			const detailCard = (function () {
				if (!sel) {
					return el("div", { className: "aoci-card" },
						el("h4", null, "仓库细节"),
						el("div", { className: "aoci-viz-note" }, "点上方任意图表或表格行，查看该仓库的覆盖、预算与目录分布。"));
				}
				if (detailBusy) {
					return el("div", { className: "aoci-card" }, el("h4", null, "仓库细节"), el("div", { className: "aoci-viz-note" }, "载入 " + sel + " …"));
				}
				if (detailErr) {
					return el("div", { className: "aoci-card" }, el("h4", null, "仓库细节"), el("div", { className: "aoci-banner bad" }, detailErr));
				}
				if (!detail) {
					return el("div", { className: "aoci-card" }, el("h4", null, "仓库细节"), el("div", { className: "aoci-viz-note" }, "暂无数据"));
				}
				const m = detail.metrics || {};
				const evo = detail.evolution || {};
				const growth = evo.growth || {};
				const row = rowsAll.filter((item) => item.path === sel)[0] || null;
				const dirRows = (detail.dirs || []).slice(0, 8).map((item) => ({ key: item.dir, label: item.dir || ".", value: Number(item.count) || 0 }));
				const budgetRows = typeof m.budgetTokens === "number"
					? [{ key: "budget", label: "索引预算", value: m.budgetTokens, right: (m.budgetTokens / 1000).toFixed(1) + "K / " + ((m.budgetTarget || 0) / 1000).toFixed(0) + "K", tone: m.budgetStatus === "healthy" ? "ok" : "warn" }]
					: [];
				const fields = el("div", { className: "aoci-grid" },
					el(Field, { key: "cov", label: "覆盖", value: dash(m.entryCount) + " / " + dash(m.sourceCount) + "（" + dash(m.coveragePct, "%") + "）" }),
					el(Field, { key: "s", label: "带 S 约束", value: dash(m.sPresent) + " / " + dash(m.sEntries) }),
					el(Field, { key: "miss", label: "约束缺口", value: dash(m.missingConstraints) + " 条 / 高价值 " + dash(m.important) }),
					el(Field, { key: "gov", label: "治理", value: m.governanceAvailable === false ? "无治理事实" : m.aligned === true ? "已对齐" : m.aligned === false ? "未对齐（" + dash(m.driftCount) + " 处漂移）" : "—" }),
					el(Field, { key: "tx", label: "待处理事务", value: dash(m.pendingTransactions) }),
					el(Field, { key: "growth", label: "增长", value: growth.points ? growth.from + " → " + growth.to + "（" + (growth.delta >= 0 ? "＋" : "") + growth.delta + "）" : "—" }));
				const recent = (detail.verifies || []).slice(0, 4);
				return el("div", { className: "aoci-card" },
					el("h4", null, "仓库细节"),
					el("div", { className: "aoci-row", style: { marginBottom: "6px" } },
						el("div", { className: "aoci-viz-name", style: { fontWeight: 600 } }, row ? row.title : sel),
						row ? el(Chip, { tone: row.stateTone }, row.stateLabel) : null),
					el("div", { className: "aoci-viz-path", style: { marginBottom: "8px" } }, sel),
					row && row.reason ? el("div", { className: "aoci-banner warn", style: { marginBottom: "8px" } }, row.reason) : null,
					el("div", { className: "aoci-charts" },
						el("div", { className: "aoci-chart" },
							el("div", { className: "aoci-chart-h" }, el("b", null, "覆盖率"), el("span", null, "条目 / 源文件")),
							el(Ring, { pct: m.coveragePct, label: "条目覆盖率" })),
						el("div", { className: "aoci-chart" },
							el("div", { className: "aoci-chart-h" }, el("b", null, "约束与预算"), el("span", null, "带 S 约束 / 索引预算")),
							el(Ring, { pct: m.sPct, size: 72, thickness: 8, label: "S 覆盖率" }),
							el(Bars2, { rows: budgetRows, empty: "无治理事实，预算不可用" })),
						el("div", { className: "aoci-chart" },
							el("div", { className: "aoci-chart-h" }, el("b", null, "目录分布"), el("span", null, "Top 8")),
							el(Bars2, { rows: dirRows, empty: "无目录数据" }))),
					fields,
					el("div", { style: { marginTop: "10px" } },
						el("div", { className: "aoci-viz-note" }, "条目增长（" + (evo.basis === "git" ? "索引提交" : evo.basis === "ledger" ? "治理账本" : "无") + "）"),
						el(Sparkline, { points: (evo.points || []).map((item) => Number(item.count)), empty: "数据点不足，暂无趋势" })),
					recent.length > 0
						? el("div", { style: { marginTop: "10px" } },
							el("div", { className: "aoci-viz-note" }, "最近校验"),
							recent.map((item) => el("div", { className: "aoci-viz-issue", key: item.file || item.time },
								el("div", { className: "r" }, isoShort(item.time ? new Date(item.time).toISOString() : "") + " · " + String(item.result || "")))))
						: null,
					el("div", { className: "aoci-viz-note", style: { marginTop: "8px" } },
						"只读视图：这里不写索引；索引文件编辑与批次校验在会话里的「AOCI」面板（仅当前工作区）。"));
			})();

			return el("div", { className: "aoci-content" },
				head,
				err ? el("div", { className: "aoci-banner bad" }, err) : null,
				batchOpen
					? el(BatchWizard, {
						key: "batch",
						repos: rowsAll.map((row) => ({ id: row.id, title: row.title, path: row.path, hasIndex: row.hasIndex })),
						bin: bin,
						onInstalled: () => load(bin, true),
					})
					: null,
				kpis,
				el("div", { className: "aoci-charts" }, health, entryChart, coverageChart),
				issuesCard,
				table,
				detailCard,
				el("div", { className: "aoci-viz-note" },
					"数据由宿主半聚合（每个工作区 status / check，含缓存）：CLI 不可用时治理字段显示 —，而不是 0。"));
		}

		/**
		 * 批次校验（Preflight）：把候选条目整行粘进来，一次性看到
		 * FRAS 双上限 / Tag 形态 / A、R 项数 / R 目标悬空与歧义 / 身份形态。
		 *
		 * 只读视图：请求 `POST /aoci-panel/preflight`，宿主只读索引卷做确定性校验，
		 * 不写索引、不碰 Baseline、不调用任何维护命令。
		 */
		function BatchPreflightView(props) {
			const el = react.createElement;
			const [text, setText] = react.useState("");
			const [repo, setRepo] = react.useState(props && props.repo ? String(props.repo) : "");
			const [busy, setBusy] = react.useState(false);
			const [err, setErr] = react.useState("");
			const [result, setResult] = react.useState(null);
			const repos = (props && props.repos) || [];

			react.useEffect(() => {
				if (props && props.repo) setRepo(String(props.repo));
			}, [props && props.repo]);

			function parseEntries() {
				const lines = text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line !== "" && line.charAt(0) !== "#");
				const entries = [];
				const bad = [];
				lines.forEach((line, index) => {
					const head = /^(.+?)\[/.exec(line);
					if (!head) {
						bad.push(index + 1);
						return;
					}
					entries.push({ path: head[1].trim(), entry: line });
				});
				return { entries, bad };
			}

			function run() {
				const parsed = parseEntries();
				if (parsed.entries.length === 0) {
					setErr("先粘贴至少一条完整条目：<path>[<tag>]: F:… | R:… | A:… | S:…");
					return;
				}
				if (parsed.bad.length > 0) {
					setErr("第 " + parsed.bad.join("、") + " 行缺少 <path>[<tag>]: 前缀");
					return;
				}
				setBusy(true);
				setErr("");
				setResult(null);
				postApi("/aoci-panel/preflight", { repo: repo, entries: parsed.entries })
					.then((res) => {
						setBusy(false);
						if (!res || res.error) {
							setErr(String((res && res.error) || "预检失败"));
							return;
						}
						setResult(res);
					})
					.catch((error) => {
						setBusy(false);
						setErr(String(error && error.message ? error.message : error));
					});
			}

			const findings = (result && result.findings) || [];
			const counts = (result && result.counts) || { errors: 0, warnings: 0 };
			const byField = (result && result.byField) || {};
			const actions = (result && result.nextActions) || [];

			const head = el("div", { className: "aoci-viz-head" },
				el("div", null,
					el("div", { className: "aoci-viz-title" }, "批次校验（Preflight）"),
					el("div", { className: "aoci-viz-sub" }, "粘贴 aoci_maintain 给的完整条目，提交前一次性看清机械性错误：FRAS 双上限、Tag 形态、A/R 项数、R 目标是否存在、candidate_id / source_sha256 形态。只读，不写索引。")));

			const repoRow = el("div", { className: "aoci-pf-row" },
				el("span", { className: "aoci-k" }, "校验基准"),
				els_select_repo(repos, repo, setRepo),
				el("span", { className: "aoci-viz-note" }, "选仓库 → 用真实标签字典与受管文件集校验；不选 → 只校验 FRAS 限额与 Tag 语法。"));

			const editor = el("div", { className: "aoci-card" },
				el("h4", null, "候选条目"),
				el("div", { className: "aoci-viz-note" }, "每行一条完整条目；行首 # 视为注释跳过。"),
				el("textarea", {
					className: "aoci-pf-area",
					value: text,
					placeholder: "lib/index.js[EE9L]: F:… | R:code:lib/x.js | A:… | S:…",
					onChange: (event) => setText(event.target.value),
				}),
				el("div", { className: "aoci-pf-row" },
					el("button", { className: "aoci-btn", disabled: busy, onClick: run }, busy ? "预检中…" : "预检"),
					el("button", { className: "aoci-btn", onClick: () => { setText(""); setResult(null); setErr(""); } }, "清空"),
					el("span", { className: "aoci-spacer" }),
					el("span", { className: "aoci-viz-note" }, "预检通过后再原样提交，candidate_id / source_sha256 不要重抄。")));

			const cards = [editor];
			if (err) cards.push(el("div", { className: "aoci-banner bad" }, err));
			if (result) {
				const chips = [el("span", { className: "aoci-pf-chip" + (counts.errors > 0 ? " bad" : " ok") }, "错误 " + String(counts.errors)),
					el("span", { className: "aoci-pf-chip" + (counts.warnings > 0 ? "" : " ok") }, "警告 " + String(counts.warnings)),
					el("span", { className: "aoci-pf-chip" }, "候选 " + String(result.checked || 0))];
				const fields = Object.keys(byField);
				for (const key of fields) chips.push(el("span", { className: "aoci-pf-chip" }, key + " " + String(byField[key])));
				cards.push(el("div", { className: "aoci-card" },
					el("h4", null, result.ok ? "预检通过" : "预检未通过"),
					el("div", { className: "aoci-pf-counts" }, chips),
					el("div", { className: "aoci-viz-note" }, String(result.context || "")),
					findings.length > 0
						? el("table", { className: "aoci-pf-table" },
							el("thead", null, el("tr", null,
								el("th", null, "级别"), el("th", null, "路径"), el("th", null, "字段"), el("th", null, "规则"), el("th", null, "说明"))),
							el("tbody", null, findings.slice(0, 120).map((item, index) =>
								el("tr", { key: String(item.index) + "-" + String(item.rule_code) + "-" + String(index) },
									el("td", { className: "aoci-pf-sev " + (item.severity === "warn" ? "warn" : "err") }, item.severity === "warn" ? "警告" : "错误"),
									el("td", null, String(item.path || "")),
									el("td", null, String(item.field || "—")),
									el("td", { className: "aoci-pf-rule" }, String(item.rule_code || "")),
									el("td", null, String(item.message || ""))))))
						: el("div", { className: "aoci-viz-note" }, "没有发现机械性问题。"),
					actions.length > 0 ? el("ul", { className: "aoci-pf-actions" }, actions.map((line, index) => el("li", { key: String(index) }, line))) : null,
					el("div", { className: "aoci-viz-note", style: { marginTop: "8px" } },
						"校验时间 " + stamp(result.checkedAt ? Date.parse(result.checkedAt) : Date.now()) + "；本视图不写任何文件。"))); 
			}
			return el("div", { className: "aoci-viz" }, head, repoRow, ...cards);
		}

		/** 仓库下拉：空值 = 不用仓库基准。 */
		function els_select_repo(repos, repo, setRepo) {
			const el = react.createElement;
			return el("select", {
				className: "aoci-select",
				value: repo || "",
				onChange: (event) => setRepo(event.target.value),
			},
			el("option", { value: "" }, "不用仓库（仅限额）"),
			repos.map((item) => el("option", { key: item.path, value: item.path }, item.title + " · " + item.path)));
		}

		function AociPanel(props) {
			const sessionId = props && props.sessionId ? String(props.sessionId) : "";
			const [bins, setBins] = react.useState([]);
			const [bin, setBin] = react.useState("");
			const [binDir, setBinDir] = react.useState("");
			const [repos, setRepos] = react.useState([]);
			const [snap, setSnap] = react.useState(null);
			const [busy, setBusy] = react.useState(true);
			const [err, setErr] = react.useState("");
			const [note, setNote] = react.useState("");
			const [q, setQ] = react.useState("");
			const [sel, setSel] = react.useState("");
			const [detail, setDetail] = react.useState(null);
			const [guideOpen, setGuideOpen] = react.useState(false);
			const [about, setAbout] = react.useState(null);
			const [aboutOpen, setAboutOpen] = react.useState(false);
			const [aboutBusy, setAboutBusy] = react.useState(false);
			const [tab, setTab] = react.useState("repo");
			const [alignBusy, setAlignBusy] = react.useState(false);
			const [align, setAlign] = react.useState(null);

			function applyState(res) {
				if (!res) {
					setErr("空响应");
					return;
				}
				if (res.error) {
					setErr(String(res.error));
					return;
				}
				setBins(res.bins || []);
				setBinDir(res.binDir || "");
				setRepos(res.repos || []);
				setSnap(res.snapshot || null);
			}

			function load(nextRepo, nextBin, force) {
				if (force) {
					setBusy(true);
					setNote("");
				}
				setErr("");
				api("/aoci-panel/state", {
					sessionId,
					binDir,
					session: "1",
					repo: nextRepo,
					bin: nextBin,
					force: force ? "1" : "",
				}).then((res) => {
					setBusy(false);
					applyState(res);
					if (force) {
						setSel("");
						setDetail(null);
					}
				}).catch((error) => {
					setBusy(false);
					setErr(String(error && error.message ? error.message : error));
				});
			}

			react.useEffect(() => {
				load("", "", false);
			}, []);

			function loadAbout(force) {
				if (force) setAboutBusy(true);
				api("/aoci-panel/about", { force: force ? "1" : "" }).then((res) => {
					setAboutBusy(false);
					if (res && !res.error) setAbout(res);
				}).catch(() => {
					setAboutBusy(false);
				});
			}

			react.useEffect(() => {
				loadAbout(false);
			}, []);

			const currentRepo = (snap && snap.repo) || "";

			function onVerify() {
				if (!currentRepo) return;
				setBusy(true);
				setNote("");
				api("/aoci-panel/verify", { repo: currentRepo, bin }).then((res) => {
					setBusy(false);
					if (!res || res.error) {
						setErr(String((res && res.error) || "校验失败"));
						return;
					}
					setNote("verify " + String(res.result || "") + (res.governanceAligned ? "（已对齐）" : "（未对齐）"));
					load(currentRepo, bin, true);
				}).catch((error) => {
					setBusy(false);
					setErr(String(error && error.message ? error.message : error));
				});
			}

			/**
			 * 自动对齐：把对齐提示词交给 AI 会话执行。面板只发起，不在浏览器里改索引；
			 * 若宿主没有会话服务，则退回展示可复制的提示词。
			 */
			function onAutoAlign() {
				if (!currentRepo || alignBusy) return;
				setAlignBusy(true);
				setAlign(null);
				setNote("");
				setErr("");
				postApi("/aoci-panel/align", { repo: currentRepo, bin, sessionId }).then((res) => {
					setAlignBusy(false);
					setAlign(res || { error: "空响应" });
					if (res && res.started) load(currentRepo, bin, false);
				}).catch((error) => {
					setAlignBusy(false);
					setAlign({ error: String(error && error.message ? error.message : error) });
				});
			}

			function onPick(id) {
				if (sel === id) {
					setSel("");
					setDetail(null);
					return;
				}
				setSel(id);
				setDetail(null);
				api("/aoci-panel/entry", { repo: currentRepo, id }).then((res) => {
					setDetail(res || null);
				}).catch((error) => {
					setDetail({ error: String(error && error.message ? error.message : error) });
				});
			}

			const entries = (snap && snap.entries) || [];
			const needle = q.trim().toLowerCase();
			const filtered = needle
				? entries.filter((item) => item.id.toLowerCase().indexOf(needle) >= 0 || item.tags.toLowerCase().indexOf(needle) >= 0 || item.f.toLowerCase().indexOf(needle) >= 0)
				: entries;
			const shown = filtered.slice(0, 300);
			const cli = (snap && snap.cli) || {};

			const hasIndex = !!(snap && snap.hasIndex);
			// 会话内页签只服务当前工作区：多工作区总览/切换统一放到设置页的
			// 「AOCI 工作区管理」，这里不出现仓库选择器。
			const NAV = hasIndex ? [
				["repo", "▤", "本工作区"],
				["assets", "✎", "索引文件"],
				["preflight", "✓", "批次校验"],
				["cognition", "◈", "认知"],
				["binding", "⛓", "绑定诊断"],
			] : [];
			const activeRepo = repos.filter((item) => item.path === currentRepo)[0] || null;
			const topbar = react.createElement("div", { className: "aoci-top" },
				react.createElement("div", null,
					react.createElement("div", { className: "aoci-top-title" }, "AOCI 认知"),
					react.createElement("div", { className: "aoci-top-sub" },
						(activeRepo ? activeRepo.title : (currentRepo ? currentRepo.split(/[\\/]/).pop() : "当前会话未识别到工作区")) +
						(hasIndex ? " · " + fmt((snap.status && snap.status.index_entries) || (snap.entries || []).length) + " 条索引" : snap ? " · 未建立索引" : ""))),
				react.createElement("span", { className: "aoci-spacer" }),
				bins.length > 1 ? react.createElement("select", {
					className: "aoci-select",
					title: "aoci 二进制（rc 版本降序）",
					value: bin,
					onChange: (event) => {
						const next = event.target.value;
						setBin(next);
						if (currentRepo) load(currentRepo, next, true);
					},
				}, bins.map((item) => react.createElement("option", { key: item.path, value: item.path }, item.name))) : null,
				snap && snap.cachedAt ? react.createElement("span", { className: "aoci-mini" }, "数据 " + stamp(snap.cachedAt)) : null,
				react.createElement("button", {
					className: "aoci-btn",
					disabled: busy,
					onClick: () => load(currentRepo, bin, true),
				}, busy ? "载入中…" : "刷新"),
				react.createElement("button", {
					className: "aoci-btn",
					disabled: busy || !currentRepo || !(snap && snap.hasIndex),
					onClick: onVerify,
				}, "校验"));


			react.useEffect(() => {
				const ids = NAV.map((item) => item[0]);
				if (ids.length && ids.indexOf(tab) < 0) setTab("repo");
			}, [snap]);

			const bodyChildren = [];
			if (err) bodyChildren.push(react.createElement("div", { className: "aoci-banner bad", key: "err" }, err));
			if (note) bodyChildren.push(react.createElement("div", { className: "aoci-banner", key: "note" }, note));
			if (guideOpen) bodyChildren.push(react.createElement(GuideCard, { key: "guide" }));
			if (aboutOpen) bodyChildren.push(react.createElement(AboutCard, {
				key: "about",
				about: about,
				busy: aboutBusy,
				onCheck: loadAbout,
			}));

			if (tab === "assets" && hasIndex) {
				bodyChildren.push(react.createElement(IndexAssetsView, {
					key: "assets",
					repo: currentRepo,
					onChanged: () => load(currentRepo, bin, true),
				}));
			}

			if (tab === "preflight" && hasIndex) {
				bodyChildren.push(react.createElement(BatchPreflightView, {
					key: "preflight",
					repo: currentRepo,
					repos: repos.filter((item) => item.path === currentRepo),
				}));
			}

			if (tab === "binding") {
				bodyChildren.push(react.createElement(BindingCard, { key: "binding", repo: currentRepo, bin: bin }));
			}

			if (tab === "cognition") {
				// bin 未选时回退到已发现的最新二进制：治理指标（覆盖/预算/对齐）只有
				// 在能跑 aoci check 时才拿得到，空 bin 会退化成「治理不可用」。
				const cogBin = bin || (bins.length > 0 ? bins[0].path : "");
				bodyChildren.push(react.createElement(CognitionView, { key: "cog", repo: currentRepo, bin: cogBin, binDir: binDir }));
			}

			if (!busy && !snap) {
				bodyChildren.push(react.createElement("div", { className: "aoci-card", key: "norepo" },
					react.createElement("h4", null, "未识别到当前会话所在的工作区"),
					react.createElement("p", { className: "aoci-intro" },
						"会话页只展示当前工作区的 AOCI。请确认该工作区已在 DSH 里注册，然后点右上角「刷新」。"),
					react.createElement("div", { className: "aoci-row" },
						react.createElement("button", { className: "aoci-btn", onClick: () => load("", bin, true) }, "刷新"))));
			}

			if (snap && snap.hasIndex === false) {
				bodyChildren.push(react.createElement("div", { className: "aoci-card", key: "initinfo" },
					react.createElement("h4", null, "为当前工作区初始化 AOCI"),
					react.createElement("p", { className: "aoci-intro" },
						"当前工作区还没有 AOCI 索引。初始化会在这里生成索引骨架与治理配置（只写入本工作区）。")
						,
					react.createElement("div", { className: "aoci-k" }, currentRepo || "-")));
				bodyChildren.push(react.createElement(InstallWizard, {
					key: "wizard",
					repo: currentRepo,
					bin: bin,
					onBinDir: (dir) => setBinDir(dir),
					onInstalled: () => load(currentRepo, "", true),
				}));
			}

			if (tab === "repo" && snap && snap.hasIndex) {
				const status = snap.status || {};
				const governance = snap.governance;
				const check = snap.check;
				const aligned = check ? check.governanceAligned : (governance ? governance.governance_aligned === true : null);

				const dirCount = {};
				entries.forEach((item) => {
					const dir = item.dir || ".";
					dirCount[dir] = (dirCount[dir] || 0) + 1;
				});
				const dirRows = Object.keys(dirCount)
					.map((dir) => ({ key: dir, label: dir, value: dirCount[dir] }))
					.sort((a, b) => b.value - a.value)
					.slice(0, 8);
				const sCount = entries.filter((item) => item.s && item.s !== "-").length;
				const sPct = entries.length ? Math.round((sCount / entries.length) * 100) : null;
				const budget = governance && governance.budget ? governance.budget : null;
				const driftList = governance ? countDrift(governance.code_drift) : [];
				const stateLabel = aligned === null ? "无治理事实" : aligned ? "已对齐" : "未对齐";
				const stateTone = aligned === null ? "warn" : aligned ? "ok" : "bad";
				bodyChildren.push(react.createElement("div", { className: "aoci-charts", key: "repocharts" },
					react.createElement("div", { className: "aoci-chart" },
						react.createElement("div", { className: "aoci-chart-h" },
							react.createElement("b", null, "项目情况"),
							react.createElement(Chip, { tone: stateTone }, stateLabel)),
						react.createElement(Ring, { pct: sPct, label: "当前页条目带 S 约束" }),
						react.createElement("div", { className: "aoci-viz-note" },
							"已载入 " + fmt(entries.length) + " 条 · 带 S 约束 " + fmt(sCount) + " 条")),
					react.createElement("div", { className: "aoci-chart" },
						react.createElement("div", { className: "aoci-chart-h" }, react.createElement("b", null, "目录分布"), react.createElement("span", null, "Top 8（已载入条目）")),
						react.createElement(Bars2, { rows: dirRows, empty: "暂无目录数据" })),
					react.createElement("div", { className: "aoci-chart" },
						react.createElement("div", { className: "aoci-chart-h" }, react.createElement("b", null, "预算与漂移"), react.createElement("span", null, "治理事实")),
						react.createElement(Bars2, {
							rows: budget
								? [{ key: "budget", label: "索引预算", value: Number(budget.whole_index_tokens) || 0, right: ((Number(budget.whole_index_tokens) || 0) / 1000).toFixed(1) + "K / " + ((Number(budget.target_tokens) || 0) / 1000).toFixed(0) + "K" }]
								: [],
							empty: "CLI 不可用，治理事实缺失",
						}),
						driftList.length === 0
							? (governance ? react.createElement("div", { className: "aoci-viz-note" }, "无 Code 漂移") : null)
							: react.createElement("div", { className: "aoci-legend-row" },
								driftList.map((item) => react.createElement("span", { key: item.label },
									react.createElement("i", { className: item.label === "仅行尾" ? "warn" : "bad" }), item.label + " " + item.count))))));
				bodyChildren.push(react.createElement("div", { className: "aoci-card", key: "overview" },
					react.createElement("h4", null, "索引概览"),
					react.createElement("div", { className: "aoci-grid" },
						react.createElement(Field, { key: "project", label: "项目", value: snap.project }),
						react.createElement(Field, { key: "layout", label: "布局", value: status.layout_mode || snap.formatVersion }),
						react.createElement(Field, { key: "entries", label: "索引条目", value: fmt(status.index_entries !== undefined ? status.index_entries : entries.length) }),
						react.createElement(Field, { key: "volumes", label: "卷", value: (snap.volumes || []).map((item) => item.id + (item.present ? "✓" : "✗")).join(" ") }),
						react.createElement(Field, { key: "composite", label: "composite_identity", value: shortHash(status.composite_identity) }),
						react.createElement(Field, { key: "baseline", label: "基线文件", value: status.baseline_exists ? fmt(status.baseline_files) : (status.baseline_exists === false ? "无" : "-") }),
						react.createElement(Field, { key: "baselineAt", label: "基线更新时间", value: status.baseline_updated || "-" }),
						react.createElement(Field, { key: "lastVerify", label: "最近 verify", value: status.last_verify || "-" }),
						react.createElement(Field, { key: "reports", label: "待处理报告", value: status.reports_pending === undefined ? "-" : fmt(status.reports_pending) })),
					(status.recent_ops || []).length > 0 ? react.createElement("div", { style: { marginTop: "8px" } },
						react.createElement("div", { className: "aoci-k" }, "最近操作"),
						react.createElement("div", { className: "aoci-code" }, status.recent_ops.slice(-5).reverse().join("\n"))) : null));

				const govChildren = [];
				govChildren.push(react.createElement("div", { className: "aoci-row", key: "line1" },
					aligned === null
						? react.createElement(Chip, { tone: "warn" }, "未取得治理事实")
						: (aligned ? react.createElement(Chip, { tone: "ok" }, "已对齐") : react.createElement(Chip, { tone: "bad" }, "未对齐")),
					check ? react.createElement(Chip, { tone: check.ok ? "ok" : "bad" }, "check " + (check.ok ? "ok" : "failed")) : null,
					check && check.nextAction ? react.createElement(Chip, { tone: check.nextAction === "none" ? "ok" : "warn" }, "下一步：" + check.nextAction) : null,
					governance ? react.createElement(Chip, { tone: Number(governance.pending_transactions) === 0 ? "ok" : "bad" }, "待处理事务 " + fmt(governance.pending_transactions)) : null,
					governance ? react.createElement(Chip, { tone: governance.recovery_pending ? "bad" : "ok" }, "Recovery " + (governance.recovery_pending ? "待处理" : "无")) : null,
					governance && governance.budget ? react.createElement(Chip, { tone: governance.budget.status === "healthy" ? "ok" : "warn" }, "预算 " + governance.budget.status + " " + fmt(governance.budget.whole_index_tokens) + "/" + fmt(governance.budget.target_tokens)) : null));

				if (governance) {
					const scope = governance.managed_scope || {};
					govChildren.push(react.createElement("div", { className: "aoci-grid", key: "grid" },
						react.createElement(Field, { key: "scopeAligned", label: "Scope 对齐", value: scope.aligned ? "是" : "否" }),
						react.createElement(Field, { key: "scopeChange", label: "需变更 Scope", value: scope.scope_change_required ? "是" : "否" }),
						react.createElement(Field, { key: "idx", label: "index 规则", value: fmt(scope.index_count) }),
						react.createElement(Field, { key: "obs", label: "observe 规则", value: fmt(scope.observe_count) }),
						react.createElement(Field, { key: "exc", label: "exclude 规则", value: fmt(scope.exclude_count) }),
						react.createElement(Field, { key: "pending", label: "待裁决观察", value: fmt(scope.observed_pending_review) }),
						react.createElement(Field, { key: "srcCount", label: "业务源文件", value: fmt(governance.code_source_count) }),
						react.createElement(Field, { key: "entryCount", label: "Code 条目", value: fmt(governance.code_entry_count) })));
					const drift = countDrift(governance.code_drift);
					govChildren.push(react.createElement("div", { key: "drift", style: { marginTop: "8px" } },
						react.createElement("div", { className: "aoci-k" }, "Code 漂移"),
						drift.length === 0
							? react.createElement("div", { className: "aoci-row" }, react.createElement(Chip, { tone: "ok" }, "无漂移"))
							: react.createElement("div", { className: "aoci-row" }, drift.map((item) => react.createElement(Chip, { key: item.label, tone: item.label === "仅行尾" ? "warn" : "bad" }, item.label + " " + fmt(item.count)))),
						drift.length > 0 ? react.createElement("div", { className: "aoci-code", style: { marginTop: "6px", maxHeight: "110px", overflow: "auto" } },
							drift.reduce((acc, item) => acc.concat(item.files.map((file) => "[" + item.label + "] " + file)), []).join("\n")) : null));
				}

				if (aligned === false) {
					govChildren.push(react.createElement("div", { key: "align", className: "aoci-row", style: { marginTop: "8px" } },
						react.createElement("button", {
							className: "aoci-btn",
							disabled: alignBusy || !currentRepo,
							onClick: onAutoAlign,
						}, alignBusy ? "正在发起…" : "自动对齐（让 AI 执行）"),
						react.createElement("span", { className: "aoci-mini" }, "点击后由 AI 会话按 aoci 治理流程完成对齐，完成后点「刷新」查看结果")));
					if (align) {
						const alignPrompt = String(align.prompt || "");
						if (align.started) {
							govChildren.push(react.createElement("div", { key: "alignOk" },
								checkRow(true, "已把对齐指令交给 AI（会话 " + String(align.sessionId || "") + (align.created ? "，新会话" : "，当前会话") + "）；AI 完成后点右上角「刷新」查看结果")));
						} else if (align.aligned) {
							govChildren.push(react.createElement("div", { key: "alignOk" },
								checkRow(true, String(align.message || "项目已对齐，无需动作"))));
						} else {
							govChildren.push(react.createElement("div", { key: "alignBad" },
								checkRow(false, String(align.reason || align.error || "自动对齐发起失败"))));
						}
						if (alignPrompt && !align.started) {
							govChildren.push(react.createElement("div", { key: "alignPrompt", className: "aoci-promptbox" },
								react.createElement("input", { className: "aoci-input", readOnly: true, value: alignPrompt }),
								react.createElement("button", { className: "aoci-btn", onClick: () => copyText(alignPrompt) }, "复制提示词")));
						}
					}
				}

				const findings = (check && check.findings) || (governance && governance.findings) || [];
				if (findings.length > 0) {
					govChildren.push(react.createElement("div", { key: "findings", style: { marginTop: "8px" } },
						react.createElement("div", { className: "aoci-k" }, "Findings"),
						react.createElement("div", { className: "aoci-code" }, findings.map((item) => "- " + String(item.code || "") + (item.domain ? " [" + item.domain + "]" : "") + (item.cause ? " ← " + item.cause : "")).join("\n"))));
				}

				if (!governance && (snap.ledger || []).length > 0) {
					govChildren.push(react.createElement("div", { key: "ledger", style: { marginTop: "8px" } },
						react.createElement("div", { className: "aoci-k" }, "持久化审计（.aoci/ledger.jsonl，来自历次真实运行）"),
						react.createElement("div", { className: "aoci-code" }, snap.ledger.map((item) => item.ts + "  " + item.op + "  exit=" + String(item.exitCode) + (item.warnings === undefined ? "" : "  warn=" + String(item.warnings)) + "  [" + item.source + "]").join("\n"))));
				}

				govChildren.push(react.createElement("div", { key: "cli", className: "aoci-k", style: { marginTop: "8px" } },
					"CLI: " + (cli.bin || "（未探测到）")
					+ (cli.transport ? " · 通道=" + cli.transport : "")
					+ (cli.sandbox ? " · sandbox=" + cli.sandbox : "")
					+ ((cli.attempts || []).length ? " · 尝试=" + cli.attempts.join(",") : "")));
				if (cli.detail) {
					govChildren.push(react.createElement("div", { key: "cliDetail", className: "aoci-code", style: { marginTop: "4px", maxHeight: "90px", overflow: "auto" } }, String(cli.detail)));
				}

				bodyChildren.push(react.createElement("div", { className: "aoci-card", key: "gov" },
					react.createElement("h4", null, "治理状态"),
					govChildren));

				const listChildren = [];
				if (detail && !detail.error) {
					const decoded = decodeTag(detail.tags, snap.dictionary, detail.domain);
					listChildren.push(react.createElement("div", { className: "aoci-detail", key: "detail" },
						react.createElement("div", { className: "aoci-row" },
							react.createElement("span", { className: "aoci-name" }, detail.id),
							react.createElement("span", { className: "aoci-tag" }, "[" + detail.tags + "]"),
							react.createElement("span", { className: "aoci-spacer" }),
							react.createElement("button", { className: "aoci-btn", onClick: () => { setSel(""); setDetail(null); } }, "收起")),
						decoded ? react.createElement("div", { className: "aoci-row" }, decoded.map((item, index) => react.createElement(Chip, { key: index }, item))) : null,
						["f", "r", "a", "s"].map((key) => react.createElement("div", { className: "aoci-field", key },
							react.createElement("b", null, key.toUpperCase() + ":"),
							react.createElement("span", null, detail[key] && detail[key] !== "-" ? detail[key] : "—")))));
				} else if (detail && detail.error) {
					listChildren.push(react.createElement("div", { className: "aoci-banner bad", key: "detailErr" }, String(detail.error)));
				}

				listChildren.push(react.createElement("div", { className: "aoci-list", key: "list" },
					shown.length === 0
						? react.createElement("div", { className: "aoci-empty" }, "无匹配条目")
						: shown.map((item) => react.createElement("div", {
							key: item.id,
							className: "aoci-item" + (sel === item.id ? " sel" : ""),
							onClick: () => onPick(item.id),
						},
							react.createElement("span", { className: "aoci-f", style: { flex: "0 0 auto" } }, item.dir ? item.dir + "/" : ""),
							react.createElement("span", { className: "aoci-name" }, item.name),
							react.createElement("span", { className: "aoci-tag" }, "[" + item.tags + "]"),
							react.createElement("span", { className: "aoci-f" }, item.f)))));

				bodyChildren.push(react.createElement("div", { className: "aoci-card", key: "entries" },
					react.createElement("h4", null, "条目浏览 · " + fmt(filtered.length) + (filtered.length !== entries.length ? " / " + fmt(entries.length) : "")),
					react.createElement("div", { className: "aoci-row", style: { marginBottom: "8px" } },
						react.createElement("input", {
							className: "aoci-input",
							style: { flex: "1" },
							placeholder: "按路径 / 标签 / F 描述搜索…",
							value: q,
							onChange: (event) => setQ(event.target.value),
						})),
					listChildren));
			}

			const navItems = NAV.map((item) => react.createElement("button", {
				type: "button",
				key: item[0],
				className: "aoci-nav-item" + (tab === item[0] ? " active" : ""),
				onClick: () => setTab(item[0]),
			},
				react.createElement("span", { className: "ico" }, item[1]),
				react.createElement("span", null, item[2])));
			const version = about && about.version ? String(about.version) : "";
			const side = react.createElement("div", { className: "aoci-side" },
				react.createElement("div", { className: "aoci-side-brand" },
					react.createElement("span", null, "AOCI 认知"),
					version ? react.createElement("span", { className: "ver" + (about && about.updateAvailable ? " new" : "") }, "v" + version) : null),
				react.createElement("div", { className: "aoci-nav-sec" }, "仓库"),
				react.createElement("div", { className: "aoci-nav" }, navItems));
			return react.createElement("div", { className: "aoci-shell" },
				side,
				react.createElement("div", { className: "aoci-main" },
					topbar,
					react.createElement("div", { className: "aoci-body" },
						busy && !snap ? react.createElement("div", { className: "aoci-empty" }, "正在读取 AOCI 状态…") : null,
						bodyChildren)));
		}

		function apply(ctx) {
			ctx.effect(() => {
				const el = document.createElement("style");
				el.setAttribute("data-dsh-aoci-panel", "");
				el.textContent = CSS;
				document.head.appendChild(el);
				return () => {
					try {
						el.remove();
					} catch (error) {
						/* 样式已移除 */
					}
				};
			}, "dsh-aoci-panel: styles");
			ctx.slots.inject("conversation.view", () => {
				return ctx.slots.register({
					name: "conversation.view",
					id: "aoci",
					order: 30,
					label: "AOCI",
				}, (props) => react.createElement(AociPanel, props));
			});
			// 设置页的独立整页：全工作区管理。conversation.view 是会话内标签，
			// 只服务当前会话工作区；跨工作区的批量管理只放在这里。
			// settings.section 才是「插件页面」的常驻入口，两者共用同一份宿主数据。
			ctx.slots.inject("settings.section", () => {
				return ctx.slots.register({
					name: "settings.section",
					id: "aoci-viz",
					order: 41,
					label: () => "AOCI 全工作区",
				}, (props) => react.createElement(WorkspaceDashboard, props));
			});
		}

		module.exports = {
			name: "dsh-aoci-panel",
			inject: ["slots"],
			apply,
		};
		return module.exports;
	}
});
