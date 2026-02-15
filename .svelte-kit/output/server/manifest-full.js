export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([]),
	mimeTypes: {},
	_: {
		client: {start:"_app/immutable/entry/start.DVr1yQ2j.js",app:"_app/immutable/entry/app.BRLlFS2S.js",imports:["_app/immutable/entry/start.DVr1yQ2j.js","_app/immutable/chunks/BBiZ0TED.js","_app/immutable/chunks/hsDVRZHc.js","_app/immutable/entry/app.BRLlFS2S.js","_app/immutable/chunks/hsDVRZHc.js","_app/immutable/chunks/D7MsWqXD.js","_app/immutable/chunks/DQ_hk06v.js","_app/immutable/chunks/Dfy1ytoS.js","_app/immutable/chunks/IRKpNh5X.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
