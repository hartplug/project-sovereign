import{It as e,Jt as t,Lt as n,Ot as r,Qt as i,St as a,Ut as o,Xt as s,Zt as c,kt as l,pt as u,tt as d}from"./crowd-DEDs101j.js";var f=class n extends l{constructor(l,d={}){super(l),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let f=this,p=d.color===void 0?new u(8355711):new u(d.color),m=d.textureWidth||512,h=d.textureHeight||512,g=d.clipBias||0,_=d.shader||n.ReflectorShader,v=d.multisample===void 0?4:d.multisample,y=new e,b=new s,x=new s,S=new s,C=new r,w=new s(0,0,-1),T=new c,E=new s,D=new s,O=new c,k=new r,A=new i(m,h,{samples:v,type:a}),j=new o({name:_.name===void 0?`unspecified`:_.name,uniforms:t.clone(_.uniforms),fragmentShader:_.fragmentShader,vertexShader:_.vertexShader});j.uniforms.tDiffuse.value=A.texture,j.uniforms.color.value=p,j.uniforms.textureMatrix.value=k,this.material=j,this.onBeforeRender=function(e,t,n){let r=this.getReflectionCamera(n);if(x.setFromMatrixPosition(f.matrixWorld),S.setFromMatrixPosition(n.matrixWorld),C.extractRotation(f.matrixWorld),b.set(0,0,1),b.applyMatrix4(C),E.subVectors(x,S),E.dot(b)>0&&this.forceUpdate===!1)return;E.reflect(b).negate(),E.add(x),C.extractRotation(n.matrixWorld),w.set(0,0,-1),w.applyMatrix4(C),w.add(S),D.subVectors(x,w),D.reflect(b).negate(),D.add(x),r.position.copy(E),r.up.set(0,1,0),r.up.applyMatrix4(C),r.up.reflect(b),r.lookAt(D),r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrix.elements[12]*=-1,k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(r.projectionMatrix),k.multiply(r.matrixWorldInverse),k.multiply(f.matrixWorld),y.setFromNormalAndCoplanarPoint(b,x),y.applyMatrix4(r.matrixWorldInverse),T.set(y.normal.x,y.normal.y,y.normal.z,y.constant);let i=r.projectionMatrix;r.isOrthographicCamera?(O.x=(Math.sign(T.x)+i.elements[8])/i.elements[0],O.y=(Math.sign(T.y)+i.elements[9])/i.elements[5],O.z=-n.far,O.w=1):(O.x=(Math.sign(T.x)+i.elements[8])/i.elements[0],O.y=(Math.sign(T.y)+i.elements[9])/i.elements[5],O.z=-1,O.w=(1+i.elements[10])/i.elements[14]),T.multiplyScalar(2/T.dot(O)),i.elements[2]=T.x,i.elements[6]=T.y,r.isOrthographicCamera?(i.elements[10]=T.z-g,i.elements[14]=T.w-1):(i.elements[10]=T.z+1-g,i.elements[14]=T.w),f.visible=!1;let a=e.getRenderTarget(),o=e.xr.enabled,s=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(A),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,r),e.xr.enabled=o,e.shadowMap.autoUpdate=s,e.setRenderTarget(a);let c=n.viewport;c!==void 0&&e.state.viewport(c),f.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),f.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};f.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var p=class{scene;mesh;wetness=1;mirror;shared={mirror:{value:null},place:{value:new r},wet:{value:1},t:{value:0},noise:{value:d()}};constructor(e,{shape:t,material:r,color:i=``,art:a,sharp:o=1024}){this.scene=e,this.mirror=new f(new n(1,1),{textureWidth:o,textureHeight:Math.round(o*.6),multisample:0,clipBias:.002}),this.mirror.rotation.x=-Math.PI/2,this.mirror.updateMatrixWorld(),this.shared.mirror.value=this.mirror.getRenderTarget().texture,this.shared.place.value=this.mirror.material.uniforms.textureMatrix.value,r.onBeforeCompile=e=>{Object.assign(e.uniforms,{mirrorMap:this.shared.mirror,mirrorPlace:this.shared.place,wet:this.shared.wet,t:this.shared.t,noiseTile:this.shared.noise}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 mirrorPlace; varying vec4 vMirror; varying vec2 vSpot;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMirror=mirrorPlace*vec4(position,1.); vSpot=position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D mirrorMap,noiseTile; uniform float wet,t; varying vec4 vMirror; varying vec2 vSpot; float h1(vec2 p){p=fract(p*vec2(127.34,311.71));p+=dot(p,p+34.5);return fract(p.x*p.y);}
        float ringAt(float d,float r,float w){return smoothstep(w,w*.35,abs(d-r));}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{vec2 s=vSpot;${i}}`).replace(`#include <opaque_fragment>`,`
        vec2 s=vSpot; float seam=0.; float shine=1.; vec3 line=vec3(0.);
        ${a}
        outgoingLight+=line*1.1;
        if(wet>.01){vec2 m=vMirror.xy/vMirror.w; float rough=texture2D(noiseTile,s*.1).g; vec2 j=(texture2D(noiseTile,s*.9).rg-.5)*.004; vec3 r=vec3(0.);
          float spread=.0022+rough*.0055; for(int i=0;i<8;i++){float k=float(i);r+=min(texture2D(mirrorMap,m+j*(1.+k*.4)+vec2(sin(k*2.4)*.7,(k-2.)*1.3)*spread).rgb,vec3(3.));} r/=8.;
          float look=1.-max(dot(normalize(vViewPosition),normal),0.); float f=.13+.7*pow(look,3.); outgoingLight+=r*f*(.6+.75*smoothstep(.3,.65,rough))*(1.-seam*.7)*wet*shine;}
        #include <opaque_fragment>`)},this.mesh=new l(t,r),this.mesh.rotation.x=-Math.PI/2,this.mesh.receiveShadow=!0,e.add(this.mesh)}reflect(e,t,n,r){this.shared.t.value=n;let i=r?this.wetness:0;this.shared.wet.value=i,i&&(this.mesh.visible=!1,this.mirror.onBeforeRender(e,this.scene,t),this.mesh.visible=!0)}dispose(){this.shared.noise.value.dispose(),this.mirror.dispose(),this.mirror.geometry.dispose()}};export{p as t};