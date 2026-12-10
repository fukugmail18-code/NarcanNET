import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,K as u,M as d,N as f,O as p,P as ee,Q as te,R as ne,S as m,T as h,U as g,V as _,W as v,X as y,Y as b,Z as re,_ as x,a as S,b as ie,c as C,d as w,et as ae,f as oe,g as se,h as ce,i as T,it as le,j as ue,k as de,l as E,m as D,n as fe,nt as pe,o as O,p as k,q as A,r as j,rt as me,s as M,t as he,tt as N,u as ge,v as _e,w as P,x as ve,y as ye,z as F}from"./index-5iCMG5Df.js";var I={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},L=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},be=new p(-1,1,1,-1,0,1),xe=new class extends S{constructor(){super(),this.setAttribute(`position`,new D([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new D([0,2,0,0,2,0],2))}},R=class{constructor(e){this._mesh=new P(xe,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,be)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Se=class extends L{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof F?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=g.clone(e.uniforms),this.material=new F({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new R(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ce=class extends L{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},we=class extends L{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Te=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new v);this._width=n.width,this._height=n.height,t=new u(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:x}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Se(I),this.copyPass.material.blending=0,this.timer=new _}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Ce!==void 0&&(r instanceof Ce?n=!0:r instanceof we&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new v);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},z={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Ee=class extends L{constructor(){super(),this.isOutputPass=!0,this.uniforms=g.clone(z.uniforms),this.material=new f({name:z.name,uniforms:this.uniforms,vertexShader:z.vertexShader,fragmentShader:z.fragmentShader}),this._fsQuad=new R(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},C.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},De=class extends L{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new M}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Oe={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new M(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},ke=class e extends L{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new v(256,256):new v(e.x,e.y),this.clearColor=new M(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new u(i,a,{type:x,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new u(i,a,{type:x,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new u(i,a,{type:x,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Oe;this.highPassUniforms=g.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new F({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new v(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new s(1,1,1),new s(1,1,1),new s(1,1,1),new s(1,1,1),new s(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=g.clone(I.uniforms),this.blendMaterial=new F({uniforms:this.copyUniforms,vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new M,this._oldClearAlpha=1,this._basic=new h,this._fsQuad=new R(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new v(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new F({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new v(.5,.5)},direction:{value:new v(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new F({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ke.BlurDirectionX=new v(1,0),ke.BlurDirectionY=new v(0,1);function B(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new S;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ae(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ae(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ae(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new T(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function V(e,t,n=1){let r=new M(t).multiplyScalar(n),i=e.attributes.position.count;return e.setAttribute(`color`,new D(Array.from({length:i},()=>[r.r,r.g,r.b]).flat(),3)),e}var H=(e,t,n,r,i,a,o,s)=>V(new j(e,t,n).translate(r,i,a),o,s);function je(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`#fff`),n.addColorStop(.3,`#6A6A6A`),n.addColorStop(.65,`#1C1C1C`),n.addColorStop(1,`#000`),t.fillStyle=n,t.fillRect(0,0,64,64),new O(e)}function Me({kind:e,paint:t}){let n=`#0B0F16`,r=`#B9C0C8`,i=[],a=e===`police`?.2:.3,o=(e,t,n)=>{for(let r of[-.18,.18])i.push(H(.03,.06,.1,e,n,r,`#FFF1D0`,3.2),H(.03,.05,.12,t,n,r,`#FF1A10`,1.8))};return e===`police`?(o(.62,-.62,a+.03),{lights:i,body:[H(1.22,.17,.5,0,a,0,`#0C0D10`),H(.56,.175,.51,-.04,a,0,`#F2F4F7`),H(.62,.15,.43,-.06,a+.15,0,n),H(.46,.03,.42,-.07,a+.235,0,`#F2F4F7`),H(.05,.1,.36,.63,a-.02,0,`#24272D`)]}):(o(.7,-.7,a+.02),{lights:i,body:[H(1.38,.16,.5,0,a,0,t),H(.46,.03,.46,.43,a+.09,0,t),H(.62,.15,.42,-.14,a+.15,0,n),H(.56,.03,.43,-.15,a+.235,0,`#F3E9D2`),H(.04,.06,.52,.7,a-.05,0,r),H(.04,.06,.52,-.7,a-.05,0,r),H(1.3,.018,.515,0,a-.01,0,r)]})}function Ne({kind:e,rim:t=`#8B929B`}){let n=e===`hooptie`,r=n?.2:.125,i=r*(n?.82:.6),a=[],o=(e,t,n,r)=>V(new E(e,e,t,20).rotateX(Math.PI/2),n,r);if(a.push(o(r,.09,`#08080A`)),n){a.push(o(i*.94,.094,`#17181C`),V(new c(i,.016,6,24).translate(0,0,.047),t,1.3),V(new c(i,.016,6,24).translate(0,0,-.047),t,1.3));for(let e=0;e<5;e++)a.push(V(new j(i,.036,.112).translate(i/2,0,0).rotateZ(e*Math.PI*.4),t,1.3))}else a.push(o(i,.096,t));return{r,geometry:B(a)}}function Pe(a,o){let c=je(),l=new i({vertexColors:!0,roughness:.38,metalness:.25}),u=new h({vertexColors:!0}),d=e=>new h({map:c,color:e,transparent:!0,blending:2,depthWrite:!1}),f=d(new M(.42,.33,.19)),p=new h,ee=new h,te=d(`#000`),ne=d(`#000`),m=(e,n,r,i,a=.045)=>new t(e,n).rotateX(-Math.PI/2).translate(r,a,i),g=b.map(e=>{let t=new se,{body:n,lights:r}=Me(e),{r:i,geometry:o}=Ne(e),s=e.kind===`police`?.38:.44;t.add(new P(B(n),l),new P(B(r),u),new P(m(1.5,.8,1.25,0),f));let c=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,n])=>{let r=new P(o,l);return r.position.set(e*s,i,n*.235),t.add(r),r});if(e.kind===`police`){let e=e=>new j(.1,.06,.19).translate(-.07,.48,e);t.add(new P(e(-.1),p),new P(e(.1),ee),new P(m(2.3,2.3,0,-.35,.05),te),new P(m(2.3,2.3,0,.35,.055),ne))}else t.add(new P(m(2.1,1.25,0,0,.05),d(new M(e.paint).multiplyScalar(2.2))));return a.add(t),{car:e,group:t,wheels:c,r:i,rolled:null}}),_=pe(o),v=B([new j(.1,.2,.15).translate(0,.1,0),new n(.055,10,8).translate(.015,.25,0),new j(.06,.16,.035).translate(.03,.09,.09),new j(.06,.16,.035).translate(.03,.09,-.09)]),y=new i({roughness:.95}),re=new i({roughness:.95}),x=new ie(v,y,_.length),S=new ie(new j(.055,.2,.055).translate(0,-.1,0),re,_.length*2),C=[`#8C8F98`,`#54647F`,`#7A5B43`,`#A39A86`,`#5E6B52`,`#8A4A42`],w=new M;_.forEach((e,t)=>{x.setColorAt(t,w.set(C[Math.floor(e.shade*C.length)]));for(let n of[0,1])S.setColorAt(t*2+n,w.set(e.shade>.5?`#3A4A66`:`#3B3836`))}),x.frustumCulled=S.frustumCulled=!1,a.add(x,S);let ae=new r,oe=new ue,ce=new k(0,0,0,`YXZ`),T=new s,le=new s(1,1,1),de=(e,t,n,r,i,a,o)=>e.setMatrixAt(t,ae.compose(T.set(n,r,i),oe.setFromEuler(ce.set(0,a,o)),le));return{move(t){for(let n of g){let{x:r,z:i,angle:a}=e(o,n.car,t);n.group.position.set(r,0,i),n.group.rotation.y=-a;let s=n.rolled?Math.min(.5,Math.hypot(r-n.rolled.x,i-n.rolled.z)):0;for(let e of n.wheels)e.rotation.z-=s/n.r;n.rolled={x:r,z:i}}let n=.5+.5*Math.sin(t*7.5),r=n**2,i=(1-n)**2;p.color.setRGB(.5+5*r,.02+.1*r,.02+.08*r),ee.color.setRGB(.02+.1*i,.06+.4*i,.6+6*i),te.color.setRGB(1.3*r,.03*r,.03*r),ne.color.setRGB(.03*i,.12*i,1.7*i),_.forEach((e,n)=>{let{x:r,z:i,angle:a}=me(e,t),o=-a,s=e.standing?0:Math.sin(t*5+e.shade*20)*.5,c=e.stoop+(e.standing?.12*Math.sin(t*.7+e.shade*9):.03*Math.sin(t*10+e.shade*40));de(x,n,r,.27,i,o,-c);for(let e of[0,1]){let t=e?.04:-.04;de(S,n*2+e,r-Math.sin(a)*t,.27,i+Math.cos(a)*t,o,e?s:-s)}}),x.instanceMatrix.needsUpdate=S.instanceMatrix.needsUpdate=!0}}}var Fe=`#0A0708`,U=y.height,Ie=4,W=(e,t,n,r=0,i=0,a=0)=>new j(e,t,n).translate(r,i,a);function G(e,t,n,{color:r=!0}={}){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new O(i);return r&&(a.colorSpace=l),a.anisotropy=8,a}function Le(e,t){t(e.image.getContext(`2d`),e.image.width,e.image.height),e.needsUpdate=!0}var K={brick:{w:46,h:17,joint:1.5,vary:1},painted:{w:46,h:17,joint:1,vary:.2,flush:!0},long:{w:98,h:12,joint:1.5,vary:1},stone:{w:86,h:44,joint:2.5,vary:1.2},siding:{w:2048,h:24,joint:1.5,vary:.25},stucco:{w:2048,h:2048,joint:0,vary:0,rough:!0}};function q({w:e,h:t,joint:n},r,i,a,o){for(let s=0;s*t<i;s++)for(let i=-1;i*e<r;i++)o(i*e+(s%2?e/2:0)+n,s*t+n,e-n*2,t-n*2,N(s*57+i*11+a*401),N(s*13+i*7+a))}var J=(e,t,n,r,i,a)=>{for(let o=0;o<r;o++){e.fillStyle=a(N(o*3+i));let r=1+3*N(o*7+i);e.fillRect(N(o*5+i)*t,N(o*11+i+.5)*n,r,r)}};function Re(e){let t=1024,n=512/3,r=[];for(let i=0;i<6;i++)for(let a=0;a<3;a++){let o=i===0&&a===e%3,s=o?66:58,c=o?128:94;r.push({x:a*n+(n-s)/2,y:t-i*170.66666666666666-(o?c:c+34),w:s,h:c,door:o,lit:!o&&N(e*97+i*13+a*5)>.6,warm:N(e*31+i*7+a)})}let i=({color:n,texture:i})=>a=>{let{h:o,s,l:c}=new M(n).getHSL({},l),u=K[i],d=(e,t,n)=>`hsl(${o*360+e} ${Math.max(0,s*100+(s>.03?t:0))}% ${c*100+n}%)`;a.fillStyle=u.flush?d(0,0,-c*25):`hsl(${o*360} ${s*72}% ${Math.min(12,c*60)}%)`,a.fillRect(0,0,512,t),q(u,512,t,e,(e,t,n,r,i,o)=>{a.fillStyle=d((i-.5)*7*u.vary,(i-.5)*14*u.vary,(o-.5)*13*u.vary),a.fillRect(e,t,n,r)}),u.rough&&J(a,512,t,9e3,e,e=>d(0,0,(e-.5)*9));for(let e of r)a.fillStyle=`#A79A90`,a.fillRect(e.x-9,e.y-17,e.w+18,13),e.door||a.fillRect(e.x-7,e.y+e.h+3,e.w+14,8),a.fillStyle=`#050404`,a.fillRect(e.x-4,e.y-4,e.w+8,e.h+8),a.fillStyle=e.door?`#1C0F0E`:`#11141A`,a.fillRect(e.x+3,e.y+3,e.w-6,e.h-6),a.fillStyle=`#050404`,a.fillRect(e.x,e.y+e.h*.48,e.w,5)},a=({texture:n})=>i=>{i.fillStyle=`#555`,i.fillRect(0,0,512,t),q(K[n],512,t,e,(e,t,n,r)=>{i.fillStyle=`#BBB`,i.fillRect(e,t,n,r)}),K[n].rough&&J(i,512,t,9e3,e,e=>e>.5?`#DDD`:`#8A8A8A`);for(let e of r)i.fillStyle=`#FFF`,i.fillRect(e.x-9,e.y-17,e.w+18,13),i.fillStyle=`#000`,i.fillRect(e.x,e.y,e.w,e.h)},o=G(512,t,i(A.walls)),s=G(512,t,a(A.walls),{color:!1});return{map:o,bump:s,light:G(512,t,e=>{e.fillStyle=`#000`,e.fillRect(0,0,512,t);for(let t of r){if(!t.lit&&!t.door)continue;let n=e.createLinearGradient(0,t.y,0,t.y+t.h);n.addColorStop(0,t.warm>.5?`#FFC98A`:`#FFE3BC`),n.addColorStop(1,`#A8511C`),e.fillStyle=n,t.door?e.fillRect(t.x+6,t.y+5,t.w-12,18):(e.fillRect(t.x+4,t.y+4,t.w-8,t.h*.48-6),e.fillRect(t.x+4,t.y+t.h*.48+7,t.w-8,t.h*.52-11))}}),paint(e){Le(o,i(e)),Le(s,a(e))}}}var ze=e=>(t,n,r)=>{let i=e=>`hsl(0 0% ${e}%)`;if(t.fillStyle=i(86),t.fillRect(0,0,n,r),e===`gravel`?J(t,n,r,7e3,3,e=>i(45+e*55)):J(t,n,r,2500,3,e=>i(83+e*6)),e===`tar`)for(let e=0;e<5;e++)t.fillStyle=i(76+14*N(e+2)),t.fillRect(0,e*r/5,n,r/5-3),t.fillStyle=i(30),t.fillRect(0,(e+1)*r/5-4,n,4);if(e===`pavers`)for(let e=0;e<6;e++)for(let a=0;a<6;a++)t.fillStyle=i(30),t.fillRect(a*n/6,e*r/6,n/6,r/6),t.fillStyle=i(72+24*N(a*7+e*31)),t.fillRect(a*n/6+2,e*r/6+2,n/6-4,r/6-4);if(e===`metal`)for(let e=0;e<9;e++)t.fillStyle=i(40),t.fillRect(e*n/9,0,3,r),t.fillStyle=i(100),t.fillRect(e*n/9+3,0,5,r)},Be=e=>G(128,64,(t,n,r)=>{let i=t.createImageData(n,r);for(let t=0;t<r;t++)for(let a=0;a<n;a++){let o=1-Math.abs((t+.5)/r*2-1),s=e?Math.sin(Math.PI*(a+.5)/n):1,c=255*o**3*s**2,l=(t*n+a)*4;i.data[l]=i.data[l+1]=i.data[l+2]=c,i.data[l+3]=255}t.putImageData(i,0,0)});function Ve(e,{lit:t=!0,street:n=null}={}){return e.onBeforeCompile=e=>{t&&(e.uniforms.uStreet=n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aRise; varying vec2 vRise; varying float vUp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRise = aRise; vUp = (instanceMatrix * vec4(transformed, 1.0)).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec2 vRise; varying float vUp;${t?` uniform vec3 uStreet;`:``}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
if (vUp > vRise.x) discard;`),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * uStreet * 0.6 * exp(-vUp * 1.9);
        totalEmissiveRadiance += vec3(3.2, 1.0, 0.22) * vRise.y * exp(-(vRise.x - vUp) * 11.0);`))},e.customProgramCacheKey=()=>`cut-${t}`,e}function He(e,{rich:n=!0}={}){let c=new he({canvas:e,antialias:!0,powerPreference:`high-performance`});c.toneMapping=4,c.toneMappingExposure=1.25,c.shadowMap.enabled=!0,c.shadowMap.type=1,c.shadowMap.autoUpdate=!1;let l=new ne,f=new de(20,1,1,160);l.background=new M(Fe),l.fog=new ce(Fe,44,74);let p=ae(),{homes:g,streets:_}=p;l.add(new _e(`#C9CEE0`,`#4A2A24`,1.5));let b=new ge(`#FFF1E8`,3.4);b.position.set(-9,17,15),b.castShadow=!0,b.shadow.mapSize.setScalar(n?2048:1024),Object.assign(b.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:60}),b.shadow.bias=-6e-4,b.shadow.normalBias=.03,l.add(b);let S={value:new M(1,.4,.2)},C=[],se=[],T=(e,t,n,{cut:i=!1}={})=>{let o=new ie(e,t,n.length);if(o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.instanceMatrix.setUsage(w),i){let t=new ye(new Float32Array(n.length*2),2);t.setUsage(w),e.setAttribute(`aRise`,t),o.customDepthMaterial=Ve(new a({depthPacking:d}),{lit:!1});let i=new r;n.forEach((e,t)=>o.setMatrixAt(t,i.makeTranslation(e.x,0,e.z))),se.push({attribute:t,list:n})}return l.add(o),o};for(let e=0;e<Ie;e++){let t=g.filter(t=>t.variant===e),n=Re(e),{map:r,bump:a,light:o}=n;C.push(n);let s=new i({map:r,bumpMap:a,bumpScale:2.2,emissiveMap:o,emissive:`#FFFFFF`,emissiveIntensity:1.15,roughness:.82});T(W(y.width,U,y.depth,0,U/2,0),Ve(s,{street:S}),t,{cut:!0})}let ue={color:`#070506`,roughness:.5,metalness:.2},E=y.width/2,D=y.depth/2;T(B([...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([e,t])=>W(.1,U,.1,e*E,U/2,t*D)),W(y.width+.05,.06,y.depth+.05,0,U/6,0),W(y.width+.1,.12,y.depth+.1,0,.06,0)]),Ve(new i(ue),{street:S}),g,{cut:!0});let pe=T(B([W(y.width+.12,.16,y.depth+.12,0,-.06,0),W(y.width+.2,.05,y.depth+.2,0,.04,0),...[-1,1].map(e=>W(.07,.18,y.depth+.08,e*E,.13,0)),...[-1,1].map(e=>W(y.width+.08,.18,.07,0,.13,e*D))]),new i({color:`#080607`,roughness:.6}),g),O=G(256,256,ze(A.roofs.texture)),k=new i({map:O,bumpMap:O,bumpScale:1.5,color:A.roofs.color,roughness:1}),j=new i({color:A.roofs.color,roughness:1}),me=T(W(y.width-.08,.02,y.depth-.08,0,.075,0),k,g),F=g.filter(e=>!e.beacon),I=g.filter(e=>e.beacon),L=g.slice(198,204).filter((e,t)=>t%3<2),be=T(B([W(.17,.5,.26,-E+.2,.3,-D+.4),W(.17,.5,.26,-E+.2,.3,D-.4)]),j,L),xe=T(B([W(.42,.26,.5,.18,.19,.1),W(.3,.12,.3,.2,.12,-.5)]),j,F),R=new h,Se=T(W(.62,.1,.68,0,.16,0),R,I),Ce=new h({transparent:!0,opacity:.22,blending:2,depthWrite:!1,side:2}),we=T(W(.86,.46,.94,0,.35,0),Ce,I);Se.castShadow=we.castShadow=!1;let z=new ve,Oe=new oe(W(.86,.46,.94,0,.35,0)),Ae=I.map(()=>{let e=new m(Oe,z);return l.add(e),e}),V=G(512,512,(e,t)=>{for(let n=0;n<8;n++)for(let r=0;r<8;r++)e.fillStyle=`hsl(12 12% ${8+N(r*7+n*31)*5}%)`,e.fillRect(r*t/8,n*t/8,t/8,t/8);e.strokeStyle=`#050303`,e.lineWidth=3;for(let n=0;n<=8;n++)e.strokeRect(n*t/8,-5,0,t+10),e.strokeRect(-5,n*t/8,t+10,0)});V.wrapS=V.wrapT=o,V.repeat.set(14,14);let H=new P(new t(130,130).rotateX(-Math.PI/2),new i({map:V,roughness:.55,metalness:.25}));H.receiveShadow=!0,l.add(H);let je=new P(B(p.blocks.map(e=>W(e.w+.5,.07,e.d+.5,e.x,.035,e.z))),new i({color:`#2A2022`,roughness:.7}));je.receiveShadow=!0,l.add(je);let Me=(e,n,r,i)=>{let a=new t(e,n).rotateX(-Math.PI/2);return r.along===`z`&&a.rotateY(Math.PI/2),r.along===`z`?a.translate(r.at,i,0):a.translate(0,i,r.at)},Ne=(e,t)=>new h({map:e,color:t,transparent:!0,blending:2,depthWrite:!1}),K=Ne(Be(!1),`#FFF`),q=new h({transparent:!0});l.add(new P(B(_.map(e=>Me(e.length,re*1.15,e,.02))),K)),l.add(new P(B(_.map(e=>Me(e.length,.055,e,.03))),q));let J=new h({transparent:!0}),He=_.filter(e=>e.along===`z`).flatMap(e=>_.filter(e=>e.along===`x`).map(t=>W(.2,.05,.2,e.at,.05,t.at)));l.add(new P(B(He),J));let Ue=Ne(Be(!0),`#FFF`),We=_.flatMap((e,n)=>[0,1].map(r=>{let i=new P(new t(2.6,.34).rotateX(-Math.PI/2),Ue);return e.along===`z`&&(i.rotation.y=Math.PI/2),l.add(i),{mesh:i,s:e,from:N(n*3+r*17),speed:(r?-1:1)*(.035+.03*N(n+r*9))}})),Ge=Pe(l,p),Ke=new M(`#FFF`),qe=new M,Y=(e,t,n,r=0)=>e.set(t).lerp(Ke,r).multiplyScalar(n),Je=structuredClone(A);function Ye(e){let{walls:t,roofs:n,lamps:r,streets:i}=e;(t.color!==Je.walls.color||t.texture!==Je.walls.texture)&&C.forEach(e=>e.paint(t)),n.texture!==Je.roofs.texture&&Le(O,ze(n.texture)),k.color.set(n.color),j.color.set(n.color),k.metalness=n.texture===`metal`?.55:0,k.roughness=n.texture===`metal`?.45:1,Y(qe,r.color,2.3*r.level),Y(Ce.color,r.color,r.level),Y(z.color,r.color,1.9*r.level,.2),Y(K.color,i.color,.75*i.level),Y(q.color,i.color,2.6*i.level),Y(J.color,i.color,4*i.level,.4),Y(Ue.color,i.color,5*i.level,.3),Y(S.value,i.color,i.level,.16),Object.assign(Je,structuredClone(e))}Ye(A);let X=null;n&&(X=new Te(c,new u(1,1,{type:x,samples:4})),X.addPass(new De(l,f)),X.addPass(new ke(new v(1,1),.2,.45,1)),X.addPass(new Ee));let Z=0,Xe=0,Ze=-1,Qe=0,Q=0,$e=0,et=new s(0,1.2,0),tt=new r,nt=new r().makeScale(0,0,0),$=new s,rt=new ee,it=new v,at=new fe,ot=new s,st=new s;function ct(){let t=e.getBoundingClientRect(),r=Math.max(1,Math.round(t.width)),i=Math.max(1,Math.round(t.height));if(r===Z&&i===Xe)return;Z=r,Xe=i;let a=Math.min(Qe?1:n?1.75:1.5,window.devicePixelRatio||1);c.setPixelRatio(a),c.setSize(r,i,!1),X?.setPixelRatio(a),X?.setSize(r,i),f.aspect=r/i}function lt(e){if(e===Ze)return;Ze=e;let t=new Map(g.map(t=>[t,le(t,e)*U]));for(let{attribute:e,list:n}of se)n.forEach((n,r)=>{let i=t.get(n);e.setXY(r,i>=U?U+1:i>0?i:-1,+(i>0&&i<U))}),e.needsUpdate=!0;let n=(e,n,r=0)=>{n.forEach((n,i)=>{let a=t.get(n);e.setMatrixAt(i,a>r?tt.makeTranslation(n.x,a,n.z):nt)}),e.instanceMatrix.needsUpdate=!0};n(pe,g),n(me,g);for(let[e,t]of[[be,F],[xe,F],[Se,I],[we,I]])n(e,t,U*.995);Ae.forEach((e,n)=>{let r=I[n];e.visible=t.get(r)>U*.995,e.position.set(r.x,U,r.z)}),c.shadowMap.needsUpdate=!0}return{render(e,t){let n=performance.now(),r=n-$e;$e=n,r<250&&(Q=r>26?Q+1:Math.max(0,Q-1)),Q>30&&Qe<2&&(Qe++,Q=0,Z=0),ct(),lt(t);let i=Math.min(1,t/te);K.opacity=q.opacity=J.opacity=i,Ue.opacity=i;for(let{mesh:t,s:n,from:r,speed:i}of We){let a=(((r+e*i)%1+1)%1-.5)*n.length;n.along===`z`?t.position.set(n.at,.06,a):t.position.set(a,.06,n.at)}let a=1+.18*Math.sin(e*1.7);R.color.copy(qe).multiplyScalar(a),Ge.move(e);let o=Math.PI/4+.16*(1-t)+.012*Math.sin(e*.25),s=50*Math.max(1,1.15/f.aspect),u=.66;f.position.set(et.x+Math.sin(o)*Math.cos(u)*s,et.y+Math.sin(u)*s,et.z+Math.cos(o)*Math.cos(u)*s),f.lookAt(et),f.updateProjectionMatrix(),l.fog.near=s-2,l.fog.far=s+25,X&&Qe<2?X.render():c.render(l,f)},roofOf(e){return $.set(e.x,U+.3,e.z).project(f),[($.x+1)/2*Z,(1-$.y)/2*Xe]},set:Ye,hiddenAt(e,t,n){if(Ze<.995)return null;rt.setFromCamera(it.set(e/Z*2-1,1-t/Xe*2),f);let r=(e,t)=>rt.ray.intersectBox(at.set(e,t),$)?$.distanceTo(f.position):1/0,i=1/0,a=null,o=null;for(let e of p.blocks){let t=r(ot.set(e.x-e.w/2,0,e.z-e.d/2),st.set(e.x+e.w/2,U,e.z+e.d/2));t<i&&(i=t,a=$.clone(),o=e)}let s=.07;for(let[e,t]of L.entries())for(let n of[-1,1]){let a=t.x-E+.2,o=t.z+n*(D-.4);if(r(ot.set(a-.085-s,U,o-.13-s),st.set(a+.085+s,U+.55+s,o+.13+s))<i)return{kind:e%2?`streets`:`walls`}}if(!o||Math.abs(n.x-o.x)>o.w/2||Math.abs(n.z-o.z)>o.d/2||a.x<o.x+o.w/2-.01)return null;let c=e=>Math.min(5,Math.max(0,Math.floor(e*6)));return{kind:`window`,col:c((o.z+o.d/2-a.z)/o.d),row:c((U-a.y)/U)}},dispose(){l.traverse(e=>{if(e.geometry?.dispose(),e.material){for(let t of[`map`,`bumpMap`,`emissiveMap`])e.material[t]?.dispose();e.material.dispose()}}),X?.dispose(),c.dispose()}}}export{He as startCity};