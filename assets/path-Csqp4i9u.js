import{$ as te,A as ar,B as or,C as ur,Ct as i,D as a,Dt as o,Et as s,F as c,H as l,I as u,M as d,N as f,Ot as p,P as m,Q as h,St as x,T,Tt as v,U,X,Z as ee,_,b,ct as C,ft as w,g,h as E,ht as D,i as O,it as e,k,kt as A,lt,m as re,n as j,nt as M,o as N,ot,pt as ae,r as oe,rt,st,t as P,vt as le,w as ue,wt as de,x as F,xt as I,y,yt as R}from"./figure-D0PuYHsT.js";var et={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},z=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},tt=new e(-1,1,1,-1,0,1),nt=new class extends a{constructor(){super(),this.setAttribute(`position`,new or([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new or([0,2,0,0,2,0],2))}},se=class{constructor(e){this._mesh=new h(nt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},it=class extends z{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof R?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=v.clone(e.uniforms),this.material=new R({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new se(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},at=class extends z{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},ie=class extends z{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ce=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new s);this._width=n.width,this._height=n.height,t=new A(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:U}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new it(et),this.copyPass.material.blending=0,this.timer=new x}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}at!==void 0&&(r instanceof at?n=!0:r instanceof ie&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new s);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ct={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},ne=class extends z{constructor(){super(),this.isOutputPass=!0,this.uniforms=v.clone(ct.uniforms),this.material=new w({name:ct.name,uniforms:this.uniforms,vertexShader:ct.vertexShader,fragmentShader:ct.fragmentShader}),this._fsQuad=new se(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},f.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ut=class extends z{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new d}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},dt={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new d(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},en=class e extends z{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new s(256,256):new s(e.x,e.y),this.clearColor=new d(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new A(i,a,{type:U,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new A(i,a,{type:U,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new A(i,a,{type:U,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let c=dt;this.highPassUniforms=v.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new R({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new s(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new o(1,1,1),new o(1,1,1),new o(1,1,1),new o(1,1,1),new o(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=v.clone(et.uniforms),this.blendMaterial=new R({uniforms:this.copyUniforms,vertexShader:et.vertexShader,fragmentShader:et.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new d,this._oldClearAlpha=1,this._basic=new te,this._fsQuad=new se(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new s(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new R({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new s(.5,.5)},direction:{value:new s(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new R({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};en.BlurDirectionX=new s(1,0),en.BlurDirectionY=new s(0,1);var B=[[.178,.79],[.177,.92],[.153,1.08],[.18,1.26],[.196,1.36],[.168,1.42],[.11,1.455],[.056,1.478]],V=.62,tn=e=>{let t=Math.max(1,B.findIndex(([,t])=>t>=e)),[[n,r],[i,a]]=[B[t-1],B[t]];return n+(i-n)*(e-r)/(a-r)};function H(e,t,n,r){let i=[],o=[];for(let a=0;a<=16;a++){let s=a/16,c=e+(t-e)*s,l=tn(c),[u,d]=n(s);for(let e=0;e<=2;e++){let t=u+(d-u)*e/2;i.push(t,c,Math.sqrt(Math.max(0,l*l-t*t))*V+r)}if(a)for(let e=0;e<2;e++){let[t,n]=[(a-1)*3+e,a*3+e];o.push(t,t+1,n+1,t,n+1,n)}}let s=new a;return s.setAttribute(`position`,new or(i,3)),s.setIndex(o),s.computeVertexNormals(),s}var nn=()=>H(1.13,1.475,e=>[-.062*e,.062*e],.009),rn=()=>H(1.13,1.46,e=>{let t=.004+.02*Math.min(1,e*3)-.009*e;return[-t,t]},.015),an=e=>H(1.12,1.46,t=>{let n=.062*t,r=n+.05*Math.sin(Math.min(1,t*1.25)*Math.PI*.62);return e>0?[n,r]:[-r,-n]},.014);function L({sleeve:e=null,trouser:t=null,shoe:n=`#15110f`,skin:r,cuff:i,boots:a=!1,bulk:o=1,metal:s=0,detail:l}){let u=l===`far`?6:10,d=e=>e===null?{cloth:!0}:{color:e},f=[];for(let p of[-1,1]){let[m,h,x]=[[p*.18,1.372,0],[p*.228,1.1,-.018],[p*.243,.872,.03]],v=-2*p;f.push({shape:N(.065*o,.046*o,m,h,u),limb:v,metal:s,...d(e)},{shape:N(.046*o,.035*o,h,x,u),limb:v,metal:s,...d(e)}),i&&f.push({shape:F(new c(.0365,.0355,.05,14),p*.2435,.848,.033),limb:v,color:i}),f.push(...oe(p,r,l).map(e=>({...e,shape:F(e.shape,p*.2445,.836,.034,[-.14,0,p*.05]),limb:v}))),f.push({shape:N(.09*o,.064*o,[p*.09,.8,0],[p*.096,.46,.006],u),limb:p,metal:s,...d(t)},{shape:N(.064*o,a?.05:.055,[p*.096,.46,.006],[p*.098,.1,-.012],u),limb:p,metal:s,...d(t)},{shape:F(new I(1,10,7),p*.1,.044,.042,[0,p*.1,0],[.047,.044,.138]),limb:p,color:n},{shape:F(new T(.084,.022,.255),p*.1,.011,.04,[0,p*.1,0]),limb:p,color:`#0b0a0a`}),a&&f.push({shape:F(new c(.073,.062,.3,14),p*.098,.2,-.004),limb:p,color:n})}return f}var W=(e=1,t={cloth:!0})=>({shape:F(E([[0,.79],...B],20),0,0,0,[0,0,0],[e,1,V*e]),...t}),G=(e,t,n,r,i=14)=>E([[e,1.455],[t,1.455+n],[t-.009,1.455+n],[e-.012,1.455],[e,1.455]],i,r,Math.PI*2-r*2),on=(e,t,n=1,r=.0045)=>{let i=([e,t])=>{let r=tn(t);return[e*n,t,Math.sqrt(Math.max(0,r*r-e*e))*V*n+.004]};return N(r,r,i(e),i(t),4)},K=e=>[...e(-1),...e(1)];function sn(e,t,n=`#7c1f2d`,r=`near`){let a=e===`suit`,o=a?`#f0f0ee`:e===`bomber`?`#e9e6df`:`#c9d6e2`,s=[W(),...L({detail:r,skin:t,trouser:a?null:e===`blazer`?`#3b3f47`:`#2c3442`,shoe:e===`sweater`||e===`bomber`?`#dcdad4`:`#15110f`,cuff:a||e===`blazer`?o:void 0})];return e===`sweater`?[...s,{shape:F(new i(.066,.016,6,18),0,1.482,0,[Math.PI/2,0,0]),cloth:!0,color:`#c4c4c4`},{shape:F(new i(.19,.012,6,20),0,.8,0,[Math.PI/2,0,0],[1,V,1]),cloth:!0,color:`#c4c4c4`}]:e===`bomber`?[...s,{shape:H(.84,1.475,e=>[-.03-.03*e,.03+.03*e],.009),color:o},{shape:G(.075,.082,.05,.75),cloth:!0,color:`#bcbcbc`},{shape:F(new i(.188,.018,6,20),0,.82,0,[Math.PI/2,0,0],[1,V,1.3]),cloth:!0,color:`#a4a4a4`},...K(e=>[{shape:H(.84,1.45,t=>e>0?[.03+.03*t,.037+.03*t]:[-.037-.03*t,-.03-.03*t],.014),color:`#c9ced6`,metal:1}])]:(s.push({shape:nn(),color:o},...K(e=>[{shape:an(e),cloth:!0,color:`#b4b4b4`}]),{shape:F(G(.066,.061,.04,a?.14:.5,18),0,0,0,[.06,0,0]),color:o},...a&&n?[]:[{shape:H(1.37,1.478,e=>[-.047*e,.047*e],.013),color:t}],{shape:H(1.3,1.322,()=>[.098,.135],.007),color:`#eeeeee`},{shape:F(new I(.009,6,5),0,1.08,tn(1.08)*V+.003),color:`#1a1a1d`}),a&&n&&s.push({shape:rn(),color:n}),s)}function cn(e,t,n,r){let a=`#1d2025`;return[W(1.02),...L({detail:n,skin:e,boots:!0,shoe:`#17181b`,bulk:1.06}),{shape:G(.074,.076,.062,.22),cloth:!0,color:`#b0b0b0`},{shape:F(new c(.187,.192,.05,20),0,.965,0,[0,0,0],[1.02,1,V*1.06]),color:a},{shape:F(new T(.055,.042,.02),0,.965,.122),color:`#aeb4bd`,metal:1},{shape:H(1.12,1.37,()=>[-.115,.115],.018),color:a},{shape:H(1.335,1.345,()=>[-.1,.1],.024),color:t,lit:1},...K(e=>[{shape:F(new T(.062,.075,.03),e*.06,1.18,.14),color:`#2a2e35`},{shape:N(.014,.014,[e*.09,1.36,.115],[e*.08,1.455,.02],5),color:a},{shape:F(new T(.085,.018,.1),e*.178,1.418,0,[0,0,-e*.32]),color:`#8f969f`,metal:1},{shape:F(new T(.052,.085,.09),e*.178,.9,.01),color:a},{shape:j(F(new I(.062,6,4),e*.096,.475,.028,[0,0,0],[1,1.15,.9])),limb:e,color:`#4a505a`,metal:.8}]),...r?[{shape:F(new I(.104,18,10),.012,ln-.028,-.008,[-.12,0,-.2],[1,.42,1.12]),color:r},{shape:F(new i(.086,.008,6,20),0,ln-.052,0,[Math.PI/2-.12,0,0],[1,1.16,1]),color:`#121316`},{shape:F(new rt(.014),.034,ln-.022,.1),color:t,lit:.8}]:[]]}var ln=1.768;function q(e,t,n,r=!1){let a=`#15181e`,o={cloth:!0,metal:1},s={color:`#c79a4e`,metal:1},l=[W(.93,{color:a}),...L({detail:n,skin:e,sleeve:a,trouser:a,shoe:`#2a2e36`,boots:!0,bulk:.94}),{shape:j(F(E([[.15,1.13],[.205,1.2],[.226,1.31],[.2,1.41],[.105,1.465]],10,Math.PI/10),0,0,0,[0,0,0],[1,1,.7])),...o},...[1.09,1.03,.97].map((e,t)=>({shape:j(F(E([[.152+t*.012,e-.034],[.168+t*.01,e-.002],[.158+t*.01,e+.03]],10,Math.PI/10),0,0,0,[0,0,0],[1,1,.68])),cloth:!0,color:`#a6a6a6`,metal:1})),{shape:j(G(.088,.128,r?.15:.1,.85,10)),...o},{shape:F(new rt(.034),0,1.31,.152,[0,0,0],[.85,1.3,.6]),color:t,lit:1},{shape:j(F(new i(.046,.009,4,6),0,1.31,.15,[0,0,Math.PI/6],[1,1.25,1])),...s},{shape:F(new c(.196,.205,.035,10),0,.915,0,[0,0,0],[1,1,.68]),...s}];return l.push(...K(e=>[{shape:N(.005,.005,[e*.032,1.33,.156],[e*.125,1.412,.09],4),color:t,lit:1},{shape:N(.004,.004,[e*.026,1.27,.156],[e*.1,1.17,.118],4),color:t,lit:1},...[0,1,2].slice(0,r?3:2).map(t=>({shape:j(F(new I(.098-t*.008,7,4,0,Math.PI*2,0,1.7),e*(.222+t*.022),1.392-t*.047,0,[0,0,-e*(.3+t*.24)],[1.12,.8,1.16])),cloth:!0,color:t%2?`#a0a0a0`:`#ffffff`,metal:1})),{shape:j(F(new m(.05,r?.27:.15,4),e*(r?.312:.29),r?1.52:1.462,-.02,[-.18,.5,-e*.82],[1,1,.45])),...r?s:o},{shape:F(new i(.1,.005,4,16,2.2),e*.232,1.37,0,[0,Math.PI/2,0],[1,1,1]),color:t,lit:1},{shape:j(N(.053,.044,[e*.248,1.07,-.012],[e*.262,.89,.028],6)),limb:-2*e,...o},{shape:N(.0045,.0045,[e*.301,1.06,-.008],[e*.307,.91,.026],4),limb:-2*e,color:t,lit:1},{shape:j(F(new m(.03,.11,4),e*.268,1.12,-.06,[-.75,0,0],[.6,1,1])),limb:-2*e,...o},{shape:j(F(new c(.052,.082,.2,5),e*.142,.81,.028,[0,0,e*.2],[.9,1,1.25])),limb:e,...o},{shape:j(N(.082,.066,[e*.096,.7,.008],[e*.097,.55,.008],7)),limb:e,cloth:!0,color:`#a6a6a6`,metal:1},{shape:j(F(new rt(.066),e*.097,.478,.04,[0,0,0],[.9,1.25,.75])),limb:e,...s},{shape:j(N(.074,.058,[e*.098,.4,.004],[e*.1,.1,-.006],6)),limb:e,...o},{shape:N(.0045,.0045,[e*.098,.39,.079],[e*.1,.14,.057],4),limb:e,color:t,lit:1},{shape:j(F(new m(.052,.15,5),e*.102,.055,.095,[Math.PI/2,0,0],[1,1,.8])),limb:e,...o}])),r&&l.push(...K(e=>[0,1,2].flatMap(n=>{let[r,i]=[[e*.08,1.34-n*.08,-.15],[e*(.34+n*.02),1.62-n*.34,-.3-n*.03]];return[{shape:j(N(.038,.004,r,i,4)),...o},{shape:N(.005,.003,[r[0],r[1]+.03,r[2]-.02],[i[0],i[1],i[2]-.006],4),color:t,lit:1}]}))),l}var un=(e,t,n)=>[W(.95,{cloth:!0,metal:.35}),...L({detail:n,skin:e,shoe:`#0d0f13`,boots:!0,bulk:.92,metal:.35}),{shape:G(.072,.088,.085,.5),cloth:!0,metal:.6},{shape:F(new i(.03,.005,6,24),0,1.33,.125),color:t,lit:1},...K(e=>[{shape:on([e*.024,1.35],[e*.14,1.41],.95),color:t,lit:1},{shape:on([e*.026,1.31],[e*.09,1.12],.95),color:t,lit:1},{shape:on([e*.09,1.12],[e*.11,.86],.95),color:t,lit:1},{shape:j(F(new I(.08,8,4,0,Math.PI*2,0,1.4),e*.21,1.385,0,[0,0,-e*.5])),cloth:!0,color:`#bbbbbb`,metal:.9},...[1.17,1.02].map(n=>({shape:F(new i(.05,.0045,4,14),e*(n>1.1?.232:.25),n,n>1.1?-.013:-.004,[Math.PI/2,e*.15,0]),limb:-2*e,color:t,lit:1})),{shape:F(new i(.068,.0045,4,16),e*.095,.55,.004,[Math.PI/2,0,0]),limb:e,color:t,lit:1}])];function dn(e){for(let{shape:t,limb:n=0}of e){let e=t.attributes.position;for(let t=0;t<e.count;t++){let[r,i,a]=[e.getX(t),e.getY(t),e.getZ(t)];if(i>1.5)continue;if(Math.abs(n)>1.5){e.setX(t,r+Math.sign(n)*.022);continue}let o=(e,t)=>Math.exp(-(((i-e)/t)**2));i>.78?e.setXYZ(t,r*(1-.1*o(1.38,.13)-.14*o(1.06,.1)),i,a*(1-.1*o(1.06,.1))+(a>.02?.03*o(1.275,.07)*Math.exp(-(((Math.abs(r)-.075)/.062)**2)):0)):e.setX(t,r*.95)}t.computeVertexNormals()}return e}var er=[`#1c2946`,`#2e333b`,`#4c535d`,`#1a1d23`,`#6e5a46`,`#3c4f66`,`#7f868e`,`#29443d`,`#5c2b35`,`#94846c`],tr=[`#39423a`,`#2b3648`,`#4a4d52`,`#5a5344`],nr=[`#aeb6c2`,`#3d5b8f`,`#8f2f38`,`#3b3f49`,`#c9b48a`,`#2f6f69`],rr=[`#1b2030`,`#26202f`,`#1c2b2c`],ir=new Map,J=(e,t,n,r,i)=>({cloths:t,height:n,share:r,shape:t=>{let n=`${e} ${t}`,r=ir.get(n)??re(i(t));ir.set(n,r);let o=new a;o.setIndex(r.index);for(let[e,t]of Object.entries(r.attributes))o.setAttribute(e,t);return o}}),Y=(e,t,n,r,i,a)=>J(e,r,i,a,e=>[...t.woman?dn(n(e)):n(e),...O(t,e)]),S=(e,t,n,r=1,i,a=er)=>Y(`${e.skin} ${t}`,e,n=>sn(t,e.skin,e.woman?null:i,n),a,n,r),t=()=>[S({skin:`#6b4430`,style:`fade`,hair:`#14100e`,beard:.35,nose:[.95,1.4],lipsFull:1.3,jaw:1.06},`suit`,1.02),S({skin:`#eabf9f`,style:`long`,hair:`#c79a58`,iris:`#4b7fa8`,woman:!0,lips:`#b8525a`,nose:[.95,.85]},`blazer`,.96),S({skin:`#e2b48c`,style:`parted`,hair:`#15120f`,nose:[.8,1.05],cheek:1.4,eye:{open:.72,tilt:.12}},`bomber`,1),S({skin:`#e3ab8a`,style:`parted`,hair:`#5a3a22`,iris:`#5d7d5a`,beard:.72,nose:[1.2,1],jaw:1.08},`sweater`,1.03),S({skin:`#54331f`,style:`afro`,hair:`#1a1210`,woman:!0,lips:`#8d3038`,nose:[.85,1.3],lipsFull:1.4,cheek:1.4},`suit`,.97),S({skin:`#f0c6a0`,style:`bob`,hair:`#120f12`,woman:!0,lips:`#c04a54`,nose:[.78,.92],cheek:1.3,eye:{open:.76,tilt:.13,size:1.05}},`blazer`,.93),S({skin:`#a87048`,style:`crop`,hair:`#120e0c`,beard:.55,nose:[1.15,1.1],iris:`#2e1a10`},`suit`,.99,1,`#274b6d`),S({skin:`#c98f66`,style:`tail`,hair:`#2f1b12`,woman:!0,lips:`#a8434a`,iris:`#5a3a1c`},`bomber`,.95),S({skin:`#7c4e35`,style:`locs`,hair:`#201512`,beard:.5,nose:[.95,1.3],lipsFull:1.25},`sweater`,1.04),S({skin:`#dcae92`,style:`crop`,hair:`#a9a49c`,iris:`#5d7f93`,beard:.6,nose:[1.2,1.05]},`suit`,1,1,`#3d4a3a`),Y(`uniform #dda482`,{skin:`#dda482`,style:`fade`,hair:`#6b4a2c`,iris:`#4f7896`,jaw:1.12},e=>cn(`#dda482`,`#59e0ff`,e,`#3a2530`),tr,1.05,.7),Y(`uniform #5f3c29`,{skin:`#5f3c29`,style:`bun`,hair:`#120d0b`,woman:!0,lips:`#83333a`,nose:[.88,1.25],lipsFull:1.25},e=>cn(`#5f3c29`,`#59e0ff`,e),tr,.98,.7),Y(`armour #e6b88f`,{skin:`#e6b88f`,style:`swept`,hair:`#17141a`,nose:[.9,.95],cheek:1.4,eye:{open:.74,tilt:.14}},e=>q(`#e6b88f`,`#59d8ff`,e),nr,1.05,.6),Y(`armour #efc4a8`,{skin:`#efc4a8`,style:`tail`,hair:`#a3432a`,iris:`#4f8a5e`,woman:!0,lips:`#b5494f`},e=>q(`#efc4a8`,`#ffb052`,e),nr,.99,.6)],Z=[`#c9b27c`,`#a8432f`,`#2f6b6a`,`#ded5c3`,`#6f8f5a`,`#d18a3d`,`#8aa7b8`,`#7b3f5c`,`#31557a`],n=()=>[S({skin:`#5d3a28`,style:`crop`,hair:`#120e0c`,nose:[.95,1.35],lipsFull:1.3},`bomber`,1.01,1,void 0,Z),S({skin:`#7a4b33`,style:`locs`,hair:`#1c1210`,woman:!0,lips:`#96403f`,nose:[.85,1.2],lipsFull:1.35,cheek:1.3},`sweater`,.95,1,void 0,Z),S({skin:`#4a2c1d`,style:`fade`,hair:`#0f0c0b`,beard:.5,nose:[1,1.4],lipsFull:1.3,jaw:1.08},`sweater`,1.04,1,void 0,Z),S({skin:`#8a5a3d`,style:`bun`,hair:`#15100e`,woman:!0,lips:`#9c4540`,nose:[.85,1.15],lipsFull:1.3,cheek:1.4},`bomber`,.94,1,void 0,Z),S({skin:`#64402c`,style:`none`,hair:`#15100e`,beard:.7,nose:[1,1.35],lipsFull:1.2},`sweater`,.99,1,void 0,Z)],sr=e=>[e(-1),e(1)],cr=(e,t=.5)=>(n,r,i)=>Math.max(0,(Math.sin(n*e+1)*Math.sin(r*e*1.2)*Math.sin(i*e+2)-t)*5)>.4?.8:0,lr=e=>[...O({skin:`#ddd2c8`,lips:`#a98a8c`,style:`none`,brows:!1,ears:!1,nose:[.85,.75],jaw:.86,cheek:1.7,eye:{size:1.3,tilt:.22},iris:`#23c3e6`,white:`#d9f6ff`,scale:[1.02,1.12,1.02],mark:(e,t,n)=>n>.5&&Math.abs(e)<.035&&t>.3?.9:0,markColor:`#d6a04c`},e),...[0,1,2].map(t=>({shape:N(.062-t*.012,.008,[0,P+.085-t*.03,-.045-t*.015],[0,P+.24-t*.12,-.3-t*.015],e===`fine`?20:9),color:[`#c9bdb0`,`#b8aa9b`,`#a8998a`][t]})),...sr(e=>({shape:N(.024,.004,[e*.075,P+.04,-.02],[e*.125,P+.14,-.2],8),color:`#c9bdb0`}))],r=()=>[J(`elarion`,[`#8fa3b5`,`#5f7f94`,`#a59a86`,`#41506b`],1.11,1,e=>[...q(`#ddd2c8`,`#7ff0ff`,e),...lr(e)]),J(`trader`,[`#5b4630`,`#3f4a3c`,`#69402e`,`#37424f`],1,1,e=>[...sn(`blazer`,`#3f8583`,void 0,e),{shape:j(F(new I(.115,7,4,0,Math.PI*2,0,1.6),.215,1.385,0,[0,0,-.4],[1.1,.8,1.15])),color:`#c08d3c`,metal:1},{shape:j(F(new I(.095,7,4,0,Math.PI*2,0,1.6),.245,1.335,0,[0,0,-.65],[1.1,.8,1.15])),color:`#8a6430`,metal:1},...Array.from({length:6},(e,t)=>({shape:on([-.15+t*.05,1.02+t*.065],[-.1+t*.05,1.085+t*.065],1.03,.015),color:`#5c3b22`})),{shape:F(new c(.19,.196,.045,18),0,.98,0,[0,0,0],[1.02,1,V*1.08]),color:`#5c3b22`},{shape:F(new c(.03,.03,.02,8),0,.98,.128,[Math.PI/2,0,0]),color:`#d6a04c`,metal:1},...[-.13,.12,.17].map((e,t)=>({shape:F(new T(.06,.075,.045),e,.93,t===2?.03:.1,[0,e*4,0]),color:`#6e4a2b`})),{shape:F(new I(.017,8,6),-.13,.985,.115),color:`#ffd36b`,lit:1},...O({skin:`#4b928f`,lips:`#2f6668`,style:`none`,brows:!1,ears:!1,nose:[.7,1.7],jaw:1.3,lipsFull:1.2,eye:{size:1.35},iris:`#e0a62e`,white:`#2b2012`,scale:[1.22,.98,1.08],mark:cr(15),markColor:`#2f6d70`},e),...sr(e=>({shape:new de(new ar([[.075,.075,-.01],[.15,.125,-.04],[.2,.06,-.07],[.185,-.02,-.03]].map(([t,n,r])=>new o(e*t,P+n,r))),12,.022,7),color:`#38302a`}))]),J(`small`,[`#c6cbd2`,`#d08a4a`,`#7fa3b8`,`#b9b08f`],.76,.9,e=>[...((e,t,n)=>[W(1.08,{cloth:!0,metal:.15}),...L({detail:n,skin:e,bulk:1.28,shoe:`#3a3f48`,boots:!0}),{shape:F(new i(.115,.03,8,24),0,1.475,0,[Math.PI/2,0,0]),color:`#c9ced6`,metal:1},{shape:F(new i(.115,.008,6,24),0,1.507,0,[Math.PI/2,0,0]),color:t,lit:1},{shape:H(1.2,1.32,()=>[-.08,.08],.03),color:`#20242b`,metal:.6},...[-.045,0,.045].map((e,n)=>({shape:F(new I(.012,8,6),e,1.26,.164),color:[`#ff8a5c`,t,`#ffd36b`][n],lit:1})),...K(e=>[{shape:F(new k(.06,.24,4,10),e*.07,1.22,-.175),color:`#aeb5bf`,metal:.8},{shape:F(new i(.061,.007,5,14),e*.07,1.3,-.175,[Math.PI/2,0,0]),color:t,lit:1},{shape:F(new i(.052,.014,6,14),e*.26,.89,.026,[Math.PI/2,0,0]),limb:-2*e,color:`#c9ced6`,metal:1}])])(`#d79a84`,`#6ff0d8`,e),...O({skin:`#dfa28c`,lips:`#b4685e`,style:`none`,brows:!1,ears:!1,nose:[.4,.8],jaw:.95,dome:.55,lipsFull:.8,eye:{size:2.1},iris:`#2b1740`,white:`#3a2350`,scale:[1.42,1.36,1.36],mark:cr(11,.62),markColor:`#b06a5e`})]),J(`dark`,rr,1.03,.9,e=>[...un(`#1b2029`,`#7ff0ff`,e),{shape:F(new I(1,20,16),0,P,.005,[.08,0,0],[.092,.142,.112]),color:`#171b24`,metal:.7},{shape:F(new c(.045,.055,.14,12),0,1.525,0),color:`#171b24`},...sr(e=>({shape:F(new I(.013,10,8),e*.036,P+.012,.108,[0,0,e*.35],[1.7,.7,.6]),color:`#9ff6ff`,lit:1})),{shape:F(new i(.118,.0035,4,40,Math.PI),0,P,-.006,[0,Math.PI/2,0],[1,1.24,1]),color:`#9ff6ff`,lit:1}]),J(`river`,[`#2b2a55`,`#4a2a5c`,`#1f4056`],1.05,1,e=>[...dn(un(`#8f86d8`,`#ff8ad0`,e)),...O({skin:`#9a90e0`,lips:`#6a4fb0`,style:`none`,brows:!1,ears:!1,woman:!0,nose:[.7,.75],cheek:1.5,eye:{size:1.4,tilt:.2},iris:`#ffc861`,white:`#241a3c`,mark:(e,t,n)=>n>0&&Math.abs(Math.abs(e)-.62)<.05&&t<.35&&t>-.35?.85:0,markColor:`#ffb7ea`},e),...Array.from({length:7},(e,t)=>{let n=(t-3)*.42;return{shape:j(F(new m(.04,.27-Math.abs(t-3)*.02,4),Math.sin(n)*.125,P+.045+Math.cos(n)*.115,-.09,[-.75,0,-n],[1,1,.22])),color:t%2?`#d77fd0`:`#6f5fd0`,metal:.25}})]),J(`sentinel`,[`#7a3b22`,`#2f3a4c`,`#5a5f3a`],1.16,.8,e=>[...q(`#b5793c`,`#ff7a3a`,e,!0),...O({skin:`#c08a48`,lips:`#6b3f22`,style:`none`,brows:!1,ears:!1,nose:[.75,1.6],jaw:1.35,cheek:1.8,eye:{size:1.1,open:.8,tilt:.25},iris:`#ff6a2a`,white:`#2a160c`,scale:[1.12,1.08,1.1],mark:(e,t,n)=>n<.55||t>.35?.55*(Math.sin(t*34)*Math.sin(Math.atan2(e,n)*16)>0?1:.3):0,markColor:`#5d3a1c`},e),...Array.from({length:5},(e,t)=>{let n=1.75-t*.36;return{shape:j(F(new m(.026,.1-Math.abs(t-1.5)*.012,4),0,P+Math.sin(n+.7)*.155,Math.cos(n+.7)*.125,[Math.PI/2-(n+.7),0,0],[.55,1,1.3])),color:`#4a2c17`}}),...sr(e=>({shape:j(N(.017,.003,[e*.05,P+.05,.095],[e*.115,P+.12,.02],5)),color:`#4a2c17`}))])];function dr(e){let t=new M({vertexColors:!0,roughness:.72});return t.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 finish; varying vec2 vFinish; ${e?`attribute float cloth,limb; attribute vec2 gait;`:``}`).replace(`#include <color_vertex>`,`#include <color_vertex>
vFinish=finish;${e?`vColor.rgb=mix(color.rgb,instanceColor.rgb*color.rgb,cloth);`:``}`),e&&(t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        if(limb!=0.){bool arm=abs(limb)>1.5;float top=arm?1.36:.88;float a=sin(gait.x)*gait.y*sign(limb)*(arm?.7:1.);float y=transformed.y-top;float z=transformed.z;transformed.y=top+y*cos(a)-z*sin(a);transformed.z=y*sin(a)+z*cos(a);}`)),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vFinish;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.27,vFinish.x);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor=vFinish.x*.88;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vFinish.y*1.7;`)},t}var ei=`#6a432f`,ti=class{body=new l;joints=[];lower=[];stride=0;ease=0;constructor(){let e=new M({color:`#2a3b63`,roughness:.62}),t=new M({color:`#18233f`,roughness:.38}),n=new M({color:`#f2f2f0`,roughness:.6}),r=new M({color:`#5a1624`,roughness:.35}),i=new M({color:`#0e0c0c`,roughness:.22}),a=g(`#c9ced6`,.25,.95),o=new l;this.body.add(o),y(o,E([[0,.79],...B],40),e,[0,0,0]).scale.z=V,y(o,nn(),n,[0,0,0],!1),y(o,rn(),r,[0,0,0],!1),y(o,H(1.3,1.322,()=>[.098,.135],.007),n,[0,0,0],!1);for(let e of[-1,1])y(o,an(e),t,[0,0,0],!1);for(let e of[1.08,.97])y(o,new I(.009,8,6),t,[0,e,tn(e)*V+.004],!1);y(o,new T(.006,.2,.01),i,[0,.89,-.119],!1),y(o,E([[.074,1.45],[.064,1.512],[.056,1.512]],24,.14,6),n,[0,0,0],!1);let s=dr(!1);y(o,re(O({skin:ei,hair:`#14100e`,style:`fade`,beard:.42,nose:[1,1.22],lipsFull:1.2,jaw:1.08,cheek:1.2},`fine`)),s,[0,0,0]);for(let t of[-1,1]){let r=new l;r.position.set(t*.186,1.364,0),r.rotation.z=t*.08,o.add(r),this.joints.push({part:r,side:t,leg:!1}),y(r,new k(.056,.22,8,16),e,[0,-.13,0]);let u=new l;u.position.y=-.29,r.add(u),this.lower.push(u),y(u,new k(.044,.19,8,16),e,[0,-.1,0]),y(u,new c(.038,.038,.035,16),n,[0,-.235,0]),y(u,re(oe(t,ei,`fine`,1.04)),s,[0,-.252,0]),t<0&&y(u,new c(.041,.041,.018,18),a,[0,-.222,0]);let d=new l;d.position.set(t*.09,.86,0),this.body.add(d),this.joints.push({part:d,side:t,leg:!0}),y(d,new k(.076,.3,8,16),e,[0,-.2,0]);let f=new l;f.position.y=-.43,d.add(f),this.lower.push(f),y(f,new c(.07,.056,.38,16),e,[0,-.18,0]),y(f,new I(.07,14,10),e,[0,0,0]),y(f,new k(.043,.16,6,14).rotateX(Math.PI/2),i,[0,-.388,.05])}}walk(e,t){this.ease+=(+(t>0)-this.ease)*Math.min(1,e*9),this.stride+=e*(4.2+t*.72);let n=Math.min(1,t/9);for(let{part:e,side:t,leg:r}of this.joints)e.rotation.x=Math.sin(this.stride+(t>0?0:Math.PI)+(r?0:Math.PI))*this.ease*(r?.42+n*.35:.3+n*.35);this.lower.forEach((e,t)=>{let r=t%2==1,i=this.stride+(t<2?Math.PI:0)+0;e.rotation.x=r?Math.max(0,-Math.cos(i))*this.ease*(.6+n*.6):-(.12+this.ease*(.25+n*.7))}),this.body.children[0].position.y=Math.abs(Math.cos(this.stride))*.035*this.ease,this.body.children[0].rotation.x=this.ease*n*.12}},[ni,ri]=[4.6,9.5],Q=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),ii=class{canvas;report;place;renderer;scene=new le;camera=new ot(56,1,.1,3e3);tickers=[];small=matchMedia(`(pointer: coarse)`).matches||innerWidth<700;sun=new u(`#ffffff`,1);sunFrom=new o(0,40,0);floor=null;composer;bloom;lamps=[0,1,2].map(()=>new lt(`#ffffff`,0,26,1.6));avatar=new ti;marker;keys=new Set;calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;watcher=new ResizeObserver(()=>this.resize());events=new AbortController;level=this.small?1:3;timing={frames:0,spent:0,slow:0,before:0,from:0,settled:!1};way=[];subject=null;yaw=0;pitch=.17;reach=4;last=0;frame=0;constructor(e,t,n){this.canvas=e,this.report=t,this.place=n,this.renderer=new ue({canvas:e,powerPreference:`high-performance`}),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1;let r=this.small?1024:1536;this.sun.castShadow=!0,this.sun.shadow.mapSize.set(r,r),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target,...this.lamps),this.marker=new h(new D(.3,.38,40),new te({color:`#ffe0a8`,transparent:!0,opacity:.9,depthWrite:!1})),this.marker.rotation.x=-Math.PI/2,this.marker.visible=!1,this.scene.add(this.marker),this.avatar.body.position.set(n.start[0],0,n.start[1]),this.avatar.body.rotation.y=Math.PI,this.scene.add(this.avatar.body),this.composer=new ce(this.renderer,new A(4,4,{type:U,samples:4})),this.bloom=new en(new s(4,4),n.glow,.5,.95),this.composer.addPass(new ut(this.scene,this.camera)),this.composer.addPass(this.bloom),this.composer.addPass(new ne)}lightFrom(e,t){let n=new ur(this.renderer),r=new le;r.add(e),this.scene.environment=n.fromScene(r,.03,1,2e3).texture,this.scene.environmentIntensity=t,n.dispose(),this.scene.add(e)}begin(){this.placeCamera(1),this.listen(),this.watcher.observe(this.canvas),this.resize(),this.renderer.setAnimationLoop(this.draw)}walkTo(e){this.setWay(this.place.stand(e)),this.subject=e}dispose(){this.renderer.setAnimationLoop(null),this.watcher.disconnect(),this.events.abort(),b(this.scene),this.floor?.dispose(),this.bloom.dispose(),this.composer.dispose(),this.renderer.dispose()}setWay(e){this.subject=null;let{x:t,z:n}=this.avatar.body.position;this.way=this.place.route([t,n],e)}listen(){let{signal:e}=this.events,t=[`w`,`a`,`s`,`d`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`];window.addEventListener(`keydown`,e=>{let n=e.key.toLowerCase();n===`shift`&&this.keys.add(n),!t.includes(n)||e.target instanceof HTMLElement&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey||document.querySelector(`dialog[open]`)||(e.preventDefault(),this.keys.add(n),this.way=[],this.subject=null)},{signal:e}),window.addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase()),{signal:e}),window.addEventListener(`blur`,()=>this.keys.clear(),{signal:e});let n=null;this.canvas.addEventListener(`pointerdown`,e=>{n={x:e.clientX,y:e.clientY,yaw:this.yaw,pitch:this.pitch,moved:!1}},{signal:e}),window.addEventListener(`pointermove`,e=>{if(!n)return;let[t,r]=[e.clientX-n.x,e.clientY-n.y];Math.hypot(t,r)>6&&(n.moved=!0),n.moved&&(this.subject=null,this.yaw=n.yaw-t/190,this.pitch=X.clamp(n.pitch+r/260,-.12,.95))},{signal:e}),window.addEventListener(`pointerup`,e=>{n&&!n.moved&&e.target===this.canvas&&this.walkToPoint(e),n=null},{signal:e}),window.addEventListener(`pointercancel`,()=>{n=null},{signal:e})}walkToPoint(e){let t=this.canvas.getBoundingClientRect(),n=new ae;n.setFromCamera(new s((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.camera);let r=n.ray.intersectPlane(new st(new o(0,1,0),0),new o);r&&r.distanceTo(this.avatar.body.position)<80&&this.setWay([r.x,r.z])}move(e){let t=(...e)=>+!!e.some(e=>this.keys.has(e)),n=t(`w`,`arrowup`)-t(`s`,`arrowdown`),r=t(`d`,`arrowright`)-t(`a`,`arrowleft`),{position:i,rotation:a}=this.avatar.body,o=this.keys.has(`shift`)?ri:ni,c=new s;if(n||r)c.set(r*Math.cos(this.yaw)-n*Math.sin(this.yaw),-r*Math.sin(this.yaw)-n*Math.cos(this.yaw)).normalize();else{for(;this.way.length&&Math.hypot(this.way[0][0]-i.x,this.way[0][1]-i.z)<.25;)this.way.shift();if(!this.way.length)return this.face(e),0;c.set(this.way[0][0]-i.x,this.way[0][1]-i.z),o=c.length()+(this.way.length-1)*5>5?ri:ni,o=Math.min(o,c.length()/Math.max(e,.001)),c.normalize()}let[l,u]=[i.x+c.x*o*e,i.z+c.y*o*e];if(this.place.can(l,u,.35))i.set(l,0,u);else if(this.place.can(l,i.z,.35))i.x=l;else if(this.place.can(i.x,u,.35))i.z=u;else return this.way=[],0;return a.y+=Q(a.y,Math.atan2(c.x,c.y))*Math.min(1,e*10),this.way.length&&(this.yaw+=Q(this.yaw,Math.atan2(-c.x,-c.y))*Math.min(1,e*1.7)),o}face(e){if(!this.subject)return;let{position:t,rotation:n}=this.avatar.body,{at:r}=this.place.spots[this.subject],[i,a]=[r[0]-t.x,r[1]-t.z],[o,s]=this.place.facing?.(this.subject)??[Math.atan2(i,a),Math.atan2(-i,-a)+.28];n.y+=Q(n.y,o)*Math.min(1,e*5),this.yaw+=Q(this.yaw,s)*Math.min(1,e*2.4),Math.abs(Q(this.yaw,s))<.02&&(this.subject=null)}room(e,t,n){let[r,i]=[Math.sin(this.yaw)*Math.cos(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)];for(let a=.8;a<n;a+=.35)if(!this.place.sees(e+r*a,t+i*a,e,t))return Math.max(1.6,a-.5);return n}placeCamera(e){let{x:t,z:n}=this.avatar.body.position,{height:r,back:i}=this.place.view,a=this.room(t,n,i[+(this.camera.aspect<1)]);this.reach+=(a-this.reach)*(a<this.reach?Math.max(e,.35):e*.5);let s=X.clamp(r-.4+Math.sin(this.pitch)*this.reach,.5,this.place.ceiling(t,n)),c=new o(t+Math.sin(this.yaw)*Math.cos(this.pitch)*this.reach,s,n+Math.cos(this.yaw)*Math.cos(this.pitch)*this.reach);this.camera.position.lerp(c,e),this.camera.lookAt(t,r,n)}light(e){let t=this.place.lamps.map(t=>({lamp:t,d:Math.hypot(t.at[0]-e.x,t.at[2]-e.z)})).sort((e,t)=>e.d-t.d);this.lamps.forEach((e,n)=>{let{lamp:r,d:i}=t[n];e.position.set(...r.at),e.color.set(r.color),e.intensity=r.power*Math.min(1,(t[3].d-i)/7)})}resize(){let{clientWidth:e,clientHeight:t}=this.canvas;if(!e||!t)return;let n=Math.min(devicePixelRatio,[1,1.25,1,1.3][this.level]*(e<500?1.6:1));this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.bloom.setSize(e*n/2,t*n/2),this.camera.aspect=e/t,this.camera.fov=e<t?66:56,this.camera.updateProjectionMatrix()}keepSmooth(e){let t=this.timing;if(t.settled)return;if(document.hidden||e>.09){t.frames=t.spent=0;return}if(t.frames+=1,t.spent+=e,t.frames<90)return;let n=t.spent/t.frames;t.frames=t.spent=0,t.before&&n>t.before*.9?(this.level=t.from,t.settled=!0,this.resize()):(t.before=0,t.slow=n>.025?t.slow+1:0,t.slow>1&&this.level>0&&(t.before=n,t.from=this.level,t.slow=0,--this.level,this.resize()))}draw=e=>{let t=Math.min(.1,(e-this.last)/1e3);this.last=e,this.frame>60&&this.keepSmooth(t);let n=this.move(t);this.avatar.walk(t,n),this.placeCamera(1-Math.exp(-t*7));let{position:r}=this.avatar.body,i=this.calm?40:e/1e3;for(let e of this.tickers)e(i,t,r);let[a,s]=[Math.round(r.x/2)*2,Math.round(r.z/2)*2];this.sun.target.position.set(a,0,s),this.sun.position.set(a,0,s).add(this.sunFrom);let c=this.way.at(-1);if(this.marker.visible=c!==void 0,c&&this.marker.position.set(c[0],.04,c[1]),this.renderer.shadowMap.needsUpdate=this.frame%2==0,this.light(r),this.camera.updateMatrixWorld(),this.floor?.reflect(this.renderer,this.camera,i,this.level>1),this.level>0?this.composer.render(t):this.renderer.render(this.scene,this.camera),this.frame++%2)return;let{names:l,spots:u,near:d,sight:f}=this.place,p=l.map(e=>{let t=this.place.stand(e);return{place:e,d:Math.hypot(r.x-t[0],r.z-t[1])}}).sort((e,t)=>e.d-t.d)[0],m=p.d<d?p.place:null;this.report(m,l.map(e=>{let{at:t,label:n}=u[e],i=new o(t[0],n,t[1]).project(this.camera),a=Math.hypot(r.x-t[0],r.z-t[1]);return{place:e,x:(i.x+1)/2,y:X.clamp((1-i.y)/2,.07,.9),visible:i.z<1&&Math.abs(i.x)<.92&&m!==e&&a<f}}))}},ai=class e extends h{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new d(8355711):new d(n.color),a=n.textureWidth||512,s=n.textureHeight||512,c=n.clipBias||0,l=n.shader||e.ReflectorShader,u=n.multisample===void 0?4:n.multisample,f=new st,m=new o,h=new o,x=new o,T=new ee,X=new o(0,0,-1),_=new p,b=new o,C=new o,w=new p,g=new ee,E=new A(a,s,{samples:u,type:U}),D=new R({name:l.name===void 0?`unspecified`:l.name,uniforms:v.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});D.uniforms.tDiffuse.value=E.texture,D.uniforms.color.value=i,D.uniforms.textureMatrix.value=g,this.material=D,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(h.setFromMatrixPosition(r.matrixWorld),x.setFromMatrixPosition(n.matrixWorld),T.extractRotation(r.matrixWorld),m.set(0,0,1),m.applyMatrix4(T),b.subVectors(h,x),b.dot(m)>0&&this.forceUpdate===!1)return;b.reflect(m).negate(),b.add(h),T.extractRotation(n.matrixWorld),X.set(0,0,-1),X.applyMatrix4(T),X.add(x),C.subVectors(h,X),C.reflect(m).negate(),C.add(h),i.position.copy(b),i.up.set(0,1,0),i.up.applyMatrix4(T),i.up.reflect(m),i.lookAt(C),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(i.projectionMatrix),g.multiply(i.matrixWorldInverse),g.multiply(r.matrixWorld),f.setFromNormalAndCoplanarPoint(m,h),f.applyMatrix4(i.matrixWorldInverse),_.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(w.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],w.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],w.z=-n.far,w.w=1):(w.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],w.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],w.z=-1,w.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(w)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-c,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-c,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),s=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(E),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=s,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};ai.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var oi=class{scene;mesh;wetness=1;mirror;shared={mirror:{value:null},place:{value:new ee},wet:{value:1},t:{value:0},noise:{value:_()}};constructor(e,{shape:t,material:n,color:r=``,art:i,sharp:a=1024}){this.scene=e,this.mirror=new ai(new C(1,1),{textureWidth:a,textureHeight:Math.round(a*.6),multisample:0,clipBias:.002}),this.mirror.rotation.x=-Math.PI/2,this.mirror.updateMatrixWorld(),this.shared.mirror.value=this.mirror.getRenderTarget().texture,this.shared.place.value=this.mirror.material.uniforms.textureMatrix.value,n.onBeforeCompile=e=>{Object.assign(e.uniforms,{mirrorMap:this.shared.mirror,mirrorPlace:this.shared.place,wet:this.shared.wet,t:this.shared.t,noiseTile:this.shared.noise}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 mirrorPlace; varying vec4 vMirror; varying vec2 vSpot;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMirror=mirrorPlace*vec4(position,1.); vSpot=position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D mirrorMap,noiseTile; uniform float wet,t; varying vec4 vMirror; varying vec2 vSpot; float h1(vec2 p){p=fract(p*vec2(127.34,311.71));p+=dot(p,p+34.5);return fract(p.x*p.y);}
        float ringAt(float d,float r,float w){return smoothstep(w,w*.35,abs(d-r));}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{vec2 s=vSpot;${r}}`).replace(`#include <opaque_fragment>`,`
        vec2 s=vSpot; float seam=0.; float shine=1.; vec3 line=vec3(0.);
        ${i}
        outgoingLight+=line*1.1;
        if(wet>.01){vec2 m=vMirror.xy/vMirror.w; float rough=texture2D(noiseTile,s*.1).g; vec2 j=(texture2D(noiseTile,s*.9).rg-.5)*.004; vec3 r=vec3(0.);
          float spread=.0022+rough*.0055; for(int i=0;i<8;i++){float k=float(i);r+=min(texture2D(mirrorMap,m+j*(1.+k*.4)+vec2(sin(k*2.4)*.7,(k-2.)*1.3)*spread).rgb,vec3(3.));} r/=8.;
          float look=1.-max(dot(normalize(vViewPosition),normal),0.); float f=.13+.7*pow(look,3.); outgoingLight+=r*f*(.6+.75*smoothstep(.3,.65,rough))*(1.-seam*.7)*wet*shine;}
        #include <opaque_fragment>`)},this.mesh=new h(t,n),this.mesh.rotation.x=-Math.PI/2,this.mesh.receiveShadow=!0,e.add(this.mesh)}reflect(e,t,n,r){this.shared.t.value=n;let i=r?this.wetness:0;this.shared.wet.value=i,i&&(this.mesh.visible=!1,this.mirror.onBeforeRender(e,this.scene,t),this.mesh.visible=!0)}dispose(){this.shared.noise.value.dispose(),this.mirror.dispose(),this.mirror.geometry.dispose()}},$=.8;function si(e,t,n){let r=Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1])/.3);for(let i=1;i<=r;i++)if(!n(e[0]+(t[0]-e[0])*i/r,e[1]+(t[1]-e[1])*i/r))return!1;return!0}function ci(e,t,n,{x:r,z:i,cols:a,rows:o}){if(n(...t)&&si(e,t,n))return[t];let s=([e,t])=>Math.min(o-1,Math.max(0,Math.round((t-i)/$)))*a+Math.min(a-1,Math.max(0,Math.round((e-r)/$))),c=e=>[r+e%a*$,i+Math.floor(e/a)*$],l=s(e),u=new Float64Array(a*o).fill(1/0),d=new Int32Array(a*o).fill(-1),f=[[0,l]];u[l]=0;let p=l,m=1/0;for(;f.length;){let r=0;for(let e=1;e<f.length;e++)f[e][0]<f[r][0]&&(r=e);let[[,i]]=f.splice(r,1),s=c(i),h=Math.hypot(s[0]-t[0],s[1]-t[1]);if(h<m&&(m=h,p=i),h<$*.75)break;for(let r=-1;r<=1;r++)for(let p=-1;p<=1;p++){let m=i%a+p,h=Math.floor(i/a)+r;if(!p&&!r||m<0||h<0||m>=a||h>=o)continue;let x=h*a+m,T=c(x),v=u[i]+Math.hypot(p,r);v>=u[x]||!n(...T)||!si(i===l?e:s,T,n)||(u[x]=v,d[x]=i,f.push([v+Math.hypot(T[0]-t[0],T[1]-t[1])/$,x]))}}let h=n(...t)&&m<$?[t]:[];for(let e=p;e!==-1&&e!==l;e=d[e])h.unshift(c(e));let x=[],T=e;for(let e=0;e<h.length;e++)e+1<h.length&&si(T,h[e+1],n)||(x.push(h[e]),T=h[e]);return x}export{dr as a,t as c,lr as i,q as l,oi as n,n as o,ii as r,r as s,ci as t};