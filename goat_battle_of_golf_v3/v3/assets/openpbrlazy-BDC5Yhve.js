import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$ as t,$r as i,$t as n,A as r,Ar as a,At as o,Bn as s,Br as c,Bt as l,C as u,Co as d,Ct as f,D,Da as m,Do as h,Dr as g,E,Ea as v,Er as ee,Et as y,Fr as te,Ft as ne,G as re,Gn as ie,Gr as ae,Gt as oe,Hr as se,Ht as b,Ir as ce,It as le,J as ue,Jn as de,Jr as fe,Jt as pe,K as me,Kr as he,Kt as x,Lr as ge,Lt as _e,M as et,Mr as tt,Mt as nt,Ni as rt,Nr as it,Nt as at,O as ot,Oi as st,Or as ct,Ot as lt,Pt as ut,Q as dt,Qi as ft,Qr as pt,Qt as mt,Rn as ht,Rr as gt,Rt as _t,S as en,Si as S,Sn as tn,Sr as nn,St as rn,T as an,Ta as on,Tr as C,Tt as sn,U,Ur as cn,Ut as ln,Vn as un,Vr as dn,Vt as T,Wn as fn,Wt as pn,X,Xi as mn,Xr as hn,Xt as gn,Y as _n,Yn as er,Yr as tr,Yt as nr,Z,Zr as rr,Zt as ir,_o as O,_r as ar,_t as or,ai,an as cr,ar as ci,bt as ur,cn as dr,cr as fr,ei as pr,en as mr,ft as hr,ga as k,gr,gt as _r,ha as A,ht as ei,ii as j,in as ti,j as ni,jr as ri,jt as M,k as ii,kr as sr,kt as oi,ln as si,lr,ma as N,mt as li,na as P,ni as ui,nn as di,oi as fi,on as pi,or as mi,pa as F,pt as hi,q as gi,qn as _i,qr as ea,qt as I,ra as L,rn as ta,sn as na,sr as ra,ta as R,ti as ia,tn as aa,vo as oa,vt as sa,w as ca,wa as z,wo as la,wt as ua,x as da,xt as fa,yt as pa,zn as ma,zr as ha,zt as ga}from"./babylon-Dp-EiMSB.js";import{n as _a}from"./lazy110-WTDiT3ao.js";var eo=e({OpenPBRMaterial:()=>w,OpenPBRMaterialDefines:()=>io,RegisterOpenpbrMaterial:()=>oo});function B(e){if(typeof e==`number`)return 1;if(e instanceof on)return 2;if(e instanceof v||e instanceof d)return 3;if(e instanceof m||e instanceof la)return 4;throw Error(`Unsupported OpenPBR property type.`)}var to=class e{populateVectorFromLinkedProperties(t){let n=B(t);for(let t in this.linkedProperties){let r=this.linkedProperties[t],i=r.numComponents;if(n<i||r.targetUniformComponentOffset>n-i){i==1?oa.Error(`Float property ${r.name} has an offset that is too large.`):oa.Error(`Vector${i} property ${r.name} won't fit in Vector${n} or has an offset that is too large.`);return}typeof r.value==`number`?e._tmpArray[r.targetUniformComponentOffset]=r.value:r.value.toArray(e._tmpArray,r.targetUniformComponentOffset)}t.fromArray(e._tmpArray)}constructor(e,t){this.linkedProperties={},this.firstLinkedKey=``,this.name=e,this.numComponents=t}};to._tmpArray=[0,0,0,0];var V=class{constructor(e,t,n,r,i=0,a){this.targetUniformComponentNum=4,this.targetUniformComponentOffset=0,this.name=e,this.targetUniformName=n,this.defaultValue=t,this.value=t,this.targetUniformComponentNum=r,this.targetUniformComponentOffset=i,this.requiredDefine=a}get numComponents(){return typeof this.defaultValue==`number`?1:B(this.defaultValue)}},H=class{get samplerName(){return this.samplerPrefix+`Sampler`}get samplerInfoName(){return`v`+this.samplerPrefix.charAt(0).toUpperCase()+this.samplerPrefix.slice(1)+`Infos`}get samplerMatrixName(){return this.samplerPrefix+`Matrix`}constructor(e,t,n){this.value=null,this.samplerPrefix=``,this.textureDefine=``,this.name=e,this.samplerPrefix=t,this.textureDefine=n}},no=class extends ma(s(_i)){},ro=class extends tn(no){},io=class extends fn(ro){constructor(e){super(e),this.NUM_SAMPLES=`0`,this.REALTIME_FILTERING=!1,this.IBL_CDF_FILTERING=!1,this.LIGHTCOUNT=0,this.VERTEXCOLOR=!1,this.BAKED_VERTEX_ANIMATION_TEXTURE=!1,this.VERTEXALPHA=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.ALPHABLEND=!1,this.ALPHA_FROM_BASE_COLOR_TEXTURE=!1,this.TRANSPARENCY_MODE_BLENDS=!1,this.ALPHATESTVALUE=`0.5`,this.PREMULTIPLYALPHA=!1,this.REFLECTIVITY_GAMMA=!1,this.REFLECTIVITYDIRECTUV=0,this.SPECULARTERM=!1,this.LODBASEDMICROSFURACE=!0,this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN=!1,this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE=!1,this.AOSTOREINMETALMAPRED=!1,this.SPECULAR_WEIGHT_IN_ALPHA=!1,this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE=!1,this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE=!1,this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL=!1,this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE=!1,this.USE_GLTF_STYLE_ANISOTROPY=!1,this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE=!1,this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA=!1,this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA=!1,this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL=!1,this.ENVIRONMENTBRDF=!1,this.ENVIRONMENTBRDF_RGBD=!1,this.FUZZENVIRONMENTBRDF=!1,this.NORMAL=!1,this.TANGENT=!1,this.OBJECTSPACE_NORMALMAP=!1,this.PARALLAX=!1,this.PARALLAX_RHS=!1,this.PARALLAXOCCLUSION=!1,this.NORMALXYSCALE=!0,this.ANISOTROPIC=!1,this.ANISOTROPIC_OPENPBR=!0,this.ANISOTROPIC_BASE=!1,this.ANISOTROPIC_COAT=!1,this.FUZZ_IBL_SAMPLES=6,this.REFRACTION_HIGH_QUALITY_BLUR=!1,this.FUZZ=!1,this.THIN_FILM=!1,this.IRIDESCENCE=!1,this.DISPERSION=!1,this.SCATTERING=!1,this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING=!1,this.SSS_SAMPLE_COUNT=16,this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER=!1,this.TRANSMISSION_SLAB=!1,this.TRANSMISSION_SLAB_VOLUME=!1,this.SUBSURFACE_SLAB=!1,this.GEOMETRY_THIN_WALLED=!1,this.REFRACTED_BACKGROUND=!1,this.REFRACTED_BACKGROUND_EYE_LAYERS=!1,this.REFRACTED_BACKGROUND_EYE_LAYERS_HIGHP=!1,this.REFRACTED_LIGHTS=!1,this.REFRACTED_ENVIRONMENT=!1,this.REFRACTED_ENVIRONMENT_OPPOSITEZ=!1,this.REFRACTED_ENVIRONMENT_LOCAL_CUBE=!1,this.RADIANCEOCCLUSION=!1,this.HORIZONOCCLUSION=!1,this.INSTANCES=!1,this.THIN_INSTANCES=!1,this.INSTANCESCOLOR=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.BONETEXTURE=!1,this.BONES_VELOCITY_ENABLED=!1,this.NONUNIFORMSCALING=!1,this.MORPHTARGETS=!1,this.MORPHTARGETS_POSITION=!1,this.MORPHTARGETS_NORMAL=!1,this.MORPHTARGETS_TANGENT=!1,this.MORPHTARGETS_UV=!1,this.MORPHTARGETS_UV2=!1,this.MORPHTARGETS_COLOR=!1,this.MORPHTARGETTEXTURE_HASPOSITIONS=!1,this.MORPHTARGETTEXTURE_HASNORMALS=!1,this.MORPHTARGETTEXTURE_HASTANGENTS=!1,this.MORPHTARGETTEXTURE_HASUVS=!1,this.MORPHTARGETTEXTURE_HASUV2S=!1,this.MORPHTARGETTEXTURE_HASCOLORS=!1,this.NUM_MORPH_INFLUENCERS=0,this.MORPHTARGETS_TEXTURE=!1,this.USEPHYSICALLIGHTFALLOFF=!1,this.USEGLTFLIGHTFALLOFF=!1,this.TWOSIDEDLIGHTING=!1,this.MIRRORED=!1,this.SHADOWFLOAT=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.POINTSIZE=!1,this.FOG=!1,this.LOGARITHMICDEPTH=!1,this.MULTIVIEW=!1,this.CAMERA_ORTHOGRAPHIC=!1,this.CAMERA_PERSPECTIVE=!1,this.AREALIGHTSUPPORTED=!0,this.FORCENORMALFORWARD=!1,this.SPECULARAA=!1,this.UNLIT=!1,this.DECAL_AFTER_DETAIL=!1,this.TEXTURE_REPETITION_MODE=0,this.DEBUGMODE=0,this.USE_VERTEX_PULLING=!1,this.VERTEX_PULLING_USE_INDEX_BUFFER=!1,this.VERTEX_PULLING_INDEX_BUFFER_32BITS=!1,this.RIGHT_HANDED=!1,this.CLUSTLIGHT_SLICES=0,this.CLUSTLIGHT_BATCH=0,this.BRDF_V_HEIGHT_CORRELATED=!0,this.MS_BRDF_ENERGY_CONSERVATION=!0,this.SPHERICAL_HARMONICS=!0,this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION=!0,this.MIX_IBL_RADIANCE_WITH_IRRADIANCE=!0,this.LEGACY_SPECULAR_ENERGY_CONSERVATION=!1,this.BASE_DIFFUSE_MODEL=0,this.DIELECTRIC_SPECULAR_MODEL=1,this.CONDUCTOR_SPECULAR_MODEL=1,this.rebuild()}reset(){super.reset(),this.ALPHATESTVALUE=`0.5`,this.NORMALXYSCALE=!0}},ao=class extends ht(ra){},w=(()=>{var e,t,n,r,o,s,l,u,f,D,h,E,v,y,ne,re,oe,b,le,ue,pe,me,x,_e,et,nt,at,ot,lt,ut,dt,mt,ht,_t,en,tn,rn,an,sn,U,ln,T,fn,pn,X,gn,_n,nr,Z,ir,O,ar,or,cr,ur,dr,mr,hr,_r,ei,ti,ni,M,ii,oi,si,li,di,pi,hi,gi,_i,I,ta,na,ra,aa,sa,ca,la,ua,da,fa,pa,ma,ga,eo,B,no,ro,w,W,oo,G,K,q,J,Y,_,p,Q;let so=ao,$=[],co,lo=[],uo=[],fo,po=[],mo=[],ho,go=[],_o=[],es,ts=[],ns=[],rs,is=[],as=[],os,ss=[],cs=[],ls,us=[],ds=[],fs,ps=[],ms=[],hs,gs=[],_s=[],ec,tc=[],nc=[],rc,ic=[],ac=[],oc,sc=[],cc=[],lc,uc=[],dc=[],fc,pc=[],mc=[],hc,gc=[],_c=[],el,tl=[],nl=[],rl,il=[],al=[],ol,sl=[],ll=[],ul,dl=[],fl=[],pl,ml=[],hl=[],gl,_l=[],eu=[],tu,nu=[],ru=[],au,ou=[],su=[],cu,lu=[],uu=[],du,fu=[],pu=[],mu,hu=[],gu=[],_u,ed=[],td=[],nd,rd=[],id=[],ad,od=[],sd=[],cd,ld=[],ud=[],dd,fd=[],pd=[],md,hd=[],gd=[],_d,ef=[],tf=[],nf,rf=[],af=[],of,sf=[],cf=[],lf,uf=[],df=[],ff,pf=[],mf=[],hf,gf=[],_f=[],ep,tp=[],np=[],rp,ip=[],ap=[],op,sp=[],cp=[],lp,up=[],dp=[],fp,pp=[],mp=[],hp,gp=[],_p=[],em,tm=[],nm=[],rm,im=[],am=[],om,sm=[],cm=[],lm,um=[],dm=[],fm,pm=[],mm=[],hm,gm=[],_m=[],eh,th=[],nh=[],rh,ih=[],ah=[],oh,sh=[],ch=[],lh,uh=[],dh=[],fh,ph=[],mh=[],hh,gh=[],_h=[],eg,tg=[],ng=[],rg,ig=[],ag=[],og,sg=[],cg=[],lg,ug=[],dg=[],fg,pg=[],mg=[],hg,gg=[],_g=[],e_,t_=[],n_=[],r_,i_=[],a_=[],o_,s_=[],c_=[],l_,u_=[],d_=[],f_,p_=[],m_=[],h_,g_=[],__=[],e1,t1=[],n1=[],r1,i1=[],a1=[],o1,s1=[],c1=[],l1,u1=[],d1=[],f1,p1=[],m1=[],h1,g1=[],_1=[],e0,t0=[],n0=[],r0,i0=[],a0=[],o0,s0=[],c0=[],l0,u0=[],d0=[],f0,p0=[],m0=[],h0,g0=[],_0=[],ev,tv,nv,rv=[],iv=[],av,ov=[],sv=[],cv,lv=[],uv=[],dv,fv=[],pv=[],mv,hv=[],gv=[],_v,ey=[],ty=[],ny,ry=[],iy=[],ay,oy=[],sy=[],cy,ly=[],uy=[],dy,fy=[],py=[],my,hy=[],gy=[],_y,e2=[],t2=[],n2,r2=[],i2=[],a2,o2=[],s2=[],c2,l2=[],u2=[],d2,f2=[],p2=[],m2,h2=[],g2=[],_2,e4=[],t4=[],n4,r4=[],i4=[],a4,o4=[],s4=[],c4;return e=class extends so{get baseWeight(){return F(this,t,`f`)}set baseWeight(e){N(this,t,e,`f`)}get baseWeightTexture(){return F(this,n,`f`)}set baseWeightTexture(e){N(this,n,e,`f`)}get baseColor(){return F(this,r,`f`)}set baseColor(e){N(this,r,e,`f`)}get baseColorTexture(){return F(this,o,`f`)}set baseColorTexture(e){N(this,o,e,`f`)}get baseDiffuseRoughness(){return F(this,s,`f`)}set baseDiffuseRoughness(e){N(this,s,e,`f`)}get baseDiffuseRoughnessTexture(){return F(this,l,`f`)}set baseDiffuseRoughnessTexture(e){N(this,l,e,`f`)}get baseMetalness(){return F(this,u,`f`)}set baseMetalness(e){N(this,u,e,`f`)}get baseMetalnessTexture(){return F(this,f,`f`)}set baseMetalnessTexture(e){N(this,f,e,`f`)}get specularWeight(){return F(this,D,`f`)}set specularWeight(e){N(this,D,e,`f`)}get specularWeightTexture(){return this._specularWeightTexture?.value??null}set specularWeightTexture(e){this._specularWeightTexture.value===e&&!this._useSpecularWeightFromSpecularColorTexture?e&&e===this._specularWeightTextureFromAlpha&&(this._specularWeightTextureFromAlpha=null,this._useSpecularWeightFromAlpha||(this._useSpecularWeightFromAlpha=!0,this._markAllSubMeshesAsTexturesDirty())):(this._specularWeightTexture.value=e,this._onSpecularWeightTextureChanged())}get specularColor(){return F(this,h,`f`)}set specularColor(e){N(this,h,e,`f`)}get specularColorTexture(){return this._specularColorTexture?.value??null}set specularColorTexture(e){let t=this._specularColorTexture.value;t!==e&&(this._specularColorTexture.value=e,this._onSpecularColorTextureChanged(t))}get specularRoughness(){return F(this,E,`f`)}set specularRoughness(e){N(this,E,e,`f`)}get specularRoughnessTexture(){return F(this,v,`f`)}set specularRoughnessTexture(e){N(this,v,e,`f`)}get specularRoughnessAnisotropy(){return F(this,y,`f`)}set specularRoughnessAnisotropy(e){N(this,y,e,`f`)}get specularRoughnessAnisotropyTexture(){return F(this,ne,`f`)}set specularRoughnessAnisotropyTexture(e){N(this,ne,e,`f`)}get specularIor(){return F(this,re,`f`)}set specularIor(e){N(this,re,e,`f`)}get transmissionWeight(){return F(this,oe,`f`)}set transmissionWeight(e){N(this,oe,e,`f`)}get transmissionWeightTexture(){return F(this,b,`f`)}set transmissionWeightTexture(e){N(this,b,e,`f`)}get transmissionColor(){return F(this,le,`f`)}set transmissionColor(e){N(this,le,e,`f`)}get transmissionColorTexture(){return F(this,ue,`f`)}set transmissionColorTexture(e){N(this,ue,e,`f`)}get transmissionDepth(){return F(this,pe,`f`)}set transmissionDepth(e){N(this,pe,e,`f`)}get transmissionDepthTexture(){return F(this,me,`f`)}set transmissionDepthTexture(e){N(this,me,e,`f`)}get transmissionScatter(){return F(this,x,`f`)}set transmissionScatter(e){N(this,x,e,`f`)}get transmissionScatterTexture(){return F(this,_e,`f`)}set transmissionScatterTexture(e){N(this,_e,e,`f`)}get transmissionScatterAnisotropy(){return F(this,et,`f`)}set transmissionScatterAnisotropy(e){N(this,et,e,`f`)}get transmissionDispersionScale(){return F(this,nt,`f`)}set transmissionDispersionScale(e){N(this,nt,e,`f`)}get transmissionDispersionScaleTexture(){return F(this,at,`f`)}set transmissionDispersionScaleTexture(e){N(this,at,e,`f`)}get transmissionDispersionAbbeNumber(){return F(this,ot,`f`)}set transmissionDispersionAbbeNumber(e){N(this,ot,e,`f`)}get subsurfaceWeight(){return F(this,lt,`f`)}set subsurfaceWeight(e){N(this,lt,e,`f`)}get subsurfaceWeightTexture(){return F(this,ut,`f`)}set subsurfaceWeightTexture(e){N(this,ut,e,`f`)}get subsurfaceColor(){return F(this,dt,`f`)}set subsurfaceColor(e){N(this,dt,e,`f`)}get subsurfaceColorTexture(){return F(this,mt,`f`)}set subsurfaceColorTexture(e){N(this,mt,e,`f`)}get subsurfaceRadius(){return F(this,ht,`f`)}set subsurfaceRadius(e){N(this,ht,e,`f`)}get subsurfaceRadiusScale(){return F(this,_t,`f`)}set subsurfaceRadiusScale(e){N(this,_t,e,`f`)}get subsurfaceRadiusScaleTexture(){return F(this,en,`f`)}set subsurfaceRadiusScaleTexture(e){N(this,en,e,`f`)}get subsurfaceScatterAnisotropy(){return F(this,tn,`f`)}set subsurfaceScatterAnisotropy(e){N(this,tn,e,`f`)}get coatWeight(){return F(this,rn,`f`)}set coatWeight(e){N(this,rn,e,`f`)}get coatWeightTexture(){return F(this,an,`f`)}set coatWeightTexture(e){N(this,an,e,`f`)}get coatColor(){return F(this,sn,`f`)}set coatColor(e){N(this,sn,e,`f`)}get coatColorTexture(){return F(this,U,`f`)}set coatColorTexture(e){N(this,U,e,`f`)}get coatRoughness(){return F(this,ln,`f`)}set coatRoughness(e){N(this,ln,e,`f`)}get coatRoughnessTexture(){return F(this,T,`f`)}set coatRoughnessTexture(e){N(this,T,e,`f`)}get coatRoughnessAnisotropy(){return F(this,fn,`f`)}set coatRoughnessAnisotropy(e){N(this,fn,e,`f`)}get coatRoughnessAnisotropyTexture(){return F(this,pn,`f`)}set coatRoughnessAnisotropyTexture(e){N(this,pn,e,`f`)}get coatIor(){return F(this,X,`f`)}set coatIor(e){N(this,X,e,`f`)}get coatDarkening(){return F(this,gn,`f`)}set coatDarkening(e){N(this,gn,e,`f`)}get coatDarkeningTexture(){return F(this,_n,`f`)}set coatDarkeningTexture(e){N(this,_n,e,`f`)}get fuzzWeight(){return F(this,nr,`f`)}set fuzzWeight(e){N(this,nr,e,`f`)}get fuzzWeightTexture(){return F(this,Z,`f`)}set fuzzWeightTexture(e){N(this,Z,e,`f`)}get fuzzColor(){return F(this,ir,`f`)}set fuzzColor(e){N(this,ir,e,`f`)}get fuzzColorTexture(){return F(this,O,`f`)}set fuzzColorTexture(e){N(this,O,e,`f`)}get fuzzRoughness(){return F(this,ar,`f`)}set fuzzRoughness(e){N(this,ar,e,`f`)}get fuzzRoughnessTexture(){return F(this,or,`f`)}set fuzzRoughnessTexture(e){N(this,or,e,`f`)}get geometryThinWalled(){return F(this,cr,`f`)}set geometryThinWalled(e){N(this,cr,e,`f`)}get geometryNormalTexture(){return F(this,ur,`f`)}set geometryNormalTexture(e){N(this,ur,e,`f`)}get geometryTangent(){return F(this,dr,`f`)}set geometryTangent(e){N(this,dr,e,`f`)}get geometryTangentAngle(){return Math.atan2(this.geometryTangent.y,this.geometryTangent.x)}set geometryTangentAngle(e){this.geometryTangent=new on(Math.cos(e),Math.sin(e))}get geometryTangentTexture(){return F(this,mr,`f`)}set geometryTangentTexture(e){N(this,mr,e,`f`)}get geometryCoatNormalTexture(){return F(this,hr,`f`)}set geometryCoatNormalTexture(e){N(this,hr,e,`f`)}get geometryCoatTangent(){return F(this,_r,`f`)}set geometryCoatTangent(e){N(this,_r,e,`f`)}get geometryCoatTangentAngle(){return Math.atan2(this.geometryCoatTangent.y,this.geometryCoatTangent.x)}set geometryCoatTangentAngle(e){this.geometryCoatTangent=new on(Math.cos(e),Math.sin(e))}get geometryCoatTangentTexture(){return F(this,ei,`f`)}set geometryCoatTangentTexture(e){N(this,ei,e,`f`)}get geometryOpacity(){return F(this,ti,`f`)}set geometryOpacity(e){N(this,ti,e,`f`)}get geometryOpacityTexture(){return F(this,ni,`f`)}set geometryOpacityTexture(e){N(this,ni,e,`f`)}get geometryThickness(){return F(this,M,`f`)}set geometryThickness(e){N(this,M,e,`f`)}get geometryThicknessTexture(){return F(this,ii,`f`)}set geometryThicknessTexture(e){N(this,ii,e,`f`)}get emissionLuminance(){return F(this,oi,`f`)}set emissionLuminance(e){N(this,oi,e,`f`)}get emissionColor(){return F(this,si,`f`)}set emissionColor(e){N(this,si,e,`f`)}get emissionColorTexture(){return F(this,li,`f`)}set emissionColorTexture(e){N(this,li,e,`f`)}get thinFilmWeight(){return F(this,di,`f`)}set thinFilmWeight(e){N(this,di,e,`f`)}get thinFilmWeightTexture(){return F(this,pi,`f`)}set thinFilmWeightTexture(e){N(this,pi,e,`f`)}get thinFilmThickness(){return F(this,hi,`f`)}set thinFilmThickness(e){N(this,hi,e,`f`)}get thinFilmThicknessMin(){return F(this,gi,`f`)}set thinFilmThicknessMin(e){N(this,gi,e,`f`)}get thinFilmThicknessTexture(){return F(this,_i,`f`)}set thinFilmThicknessTexture(e){N(this,_i,e,`f`)}get thinFilmIor(){return F(this,I,`f`)}set thinFilmIor(e){N(this,I,e,`f`)}get ambientOcclusionTexture(){return F(this,ta,`f`)}set ambientOcclusionTexture(e){N(this,ta,e,`f`)}get sssQuality(){return this._sssQuality}set sssQuality(e){this._sssQuality!==e&&(this._sssQuality=e,this.markAsDirty(1))}get sssIrradianceTexture(){return this._sssIrradianceTexture}set sssIrradianceTexture(e){this._sssIrradianceTexture!==e&&(this._sssIrradianceTexture=e,this._markAllSubMeshesAsTexturesDirty())}get sssDepthTexture(){return this._sssDepthTexture}set sssDepthTexture(e){this._sssDepthTexture!==e&&(this._sssDepthTexture=e,this._markAllSubMeshesAsTexturesDirty())}get directIntensity(){return F(this,na,`f`)}set directIntensity(e){N(this,na,e,`f`)}get environmentIntensity(){return F(this,ra,`f`)}set environmentIntensity(e){N(this,ra,e,`f`)}get useSpecularWeightFromTextureAlpha(){return F(this,aa,`f`)}set useSpecularWeightFromTextureAlpha(e){N(this,aa,e,`f`)}get forceAlphaTest(){return F(this,sa,`f`)}set forceAlphaTest(e){N(this,sa,e,`f`)}get alphaCutOff(){return F(this,ca,`f`)}set alphaCutOff(e){N(this,ca,e,`f`)}get useAmbientOcclusionFromMetallicTextureRed(){return F(this,la,`f`)}set useAmbientOcclusionFromMetallicTextureRed(e){N(this,la,e,`f`)}get useAmbientInGrayScale(){return F(this,ua,`f`)}set useAmbientInGrayScale(e){N(this,ua,e,`f`)}get hasTransparency(){return this.subsurfaceWeight>0||this.transmissionWeight>0}get hasScattering(){return this.transmissionWeight>0&&this.transmissionDepth>0&&!this.transmissionScatter.equals(d.BlackReadOnly)||this.subsurfaceWeight>0}get usePhysicalLightFalloff(){return this._lightFalloff===C.LIGHTFALLOFF_PHYSICAL}set usePhysicalLightFalloff(e){e!==this.usePhysicalLightFalloff&&(this._markAllSubMeshesAsTexturesDirty(),this._lightFalloff=e?C.LIGHTFALLOFF_PHYSICAL:C.LIGHTFALLOFF_STANDARD)}get useGLTFLightFalloff(){return this._lightFalloff===C.LIGHTFALLOFF_GLTF}set useGLTFLightFalloff(e){e!==this.useGLTFLightFalloff&&(this._markAllSubMeshesAsTexturesDirty(),this._lightFalloff=e?C.LIGHTFALLOFF_GLTF:C.LIGHTFALLOFF_STANDARD)}get useObjectSpaceNormalMap(){return F(this,da,`f`)}set useObjectSpaceNormalMap(e){N(this,da,e,`f`)}get useParallax(){return F(this,fa,`f`)}set useParallax(e){N(this,fa,e,`f`)}get useParallaxOcclusion(){return F(this,pa,`f`)}set useParallaxOcclusion(e){N(this,pa,e,`f`)}get parallaxScaleBias(){return F(this,ma,`f`)}set parallaxScaleBias(e){N(this,ma,e,`f`)}get disableLighting(){return F(this,ga,`f`)}set disableLighting(e){N(this,ga,e,`f`)}get forceIrradianceInFragment(){return F(this,eo,`f`)}set forceIrradianceInFragment(e){N(this,eo,e,`f`)}get maxSimultaneousLights(){return F(this,B,`f`)}set maxSimultaneousLights(e){N(this,B,e,`f`)}get invertNormalMapX(){return F(this,no,`f`)}set invertNormalMapX(e){N(this,no,e,`f`)}get invertNormalMapY(){return F(this,ro,`f`)}set invertNormalMapY(e){N(this,ro,e,`f`)}get twoSidedLighting(){return F(this,w,`f`)}set twoSidedLighting(e){N(this,w,e,`f`)}get useAlphaFresnel(){return F(this,W,`f`)}set useAlphaFresnel(e){N(this,W,e,`f`)}get useLinearAlphaFresnel(){return F(this,oo,`f`)}set useLinearAlphaFresnel(e){N(this,oo,e,`f`)}get environmentBRDFTexture(){return F(this,G,`f`)}set environmentBRDFTexture(e){N(this,G,e,`f`)}get forceNormalForward(){return F(this,K,`f`)}set forceNormalForward(e){N(this,K,e,`f`)}get enableSpecularAntiAliasing(){return F(this,q,`f`)}set enableSpecularAntiAliasing(e){N(this,q,e,`f`)}get useHorizonOcclusion(){return F(this,J,`f`)}set useHorizonOcclusion(e){N(this,J,e,`f`)}get useRadianceOcclusion(){return F(this,Y,`f`)}set useRadianceOcclusion(e){N(this,Y,e,`f`)}get unlit(){return F(this,_,`f`)}set unlit(e){N(this,_,e,`f`)}get applyDecalMapAfterDetailMap(){return F(this,p,`f`)}set applyDecalMapAfterDetailMap(e){N(this,p,e,`f`)}_onSpecularWeightTextureChanged(){let e=this._specularWeightTexture.value,t=!e&&this._packingSpecularWeight;t&&(this._packingSpecularWeight=!1);let n=!!e&&e===this._specularWeightTextureFromAlpha;n&&(this._specularWeightTextureFromAlpha=null),this._useSpecularWeightFromAlpha=t||n,this._useSpecularWeightFromSpecularColorTexture=t,this._markAllSubMeshesAsTexturesDirty()}_setSpecularWeightTextureFromAlpha(e){if(this._specularWeightTexture.value===e&&this._useSpecularWeightFromAlpha&&!this._useSpecularWeightFromSpecularColorTexture)return;let t=this._specularWeightTextureFromAlpha;this._specularWeightTextureFromAlpha=e;try{this.specularWeightTexture=e}finally{this._specularWeightTextureFromAlpha=t}}_clearSpecularWeightTexture(){this._packingSpecularWeight=!1,this.specularWeightTexture=null}_packSpecularWeightInSpecularColorTexture(){if(this._specularWeightTexture.value){let e=this._packingSpecularWeight;this._packingSpecularWeight=!0;try{this.specularWeightTexture=null}finally{this._packingSpecularWeight=e}}else this._useSpecularWeightFromSpecularColorTexture=!0,this._useSpecularWeightFromAlpha=!0,this._markAllSubMeshesAsTexturesDirty()}_onSpecularColorTextureChanged(e){this._useSpecularWeightFromSpecularColorTexture&&e?this._setSpecularWeightTextureFromAlpha(e):(this._useSpecularWeightFromSpecularColorTexture=!1,this._markAllSubMeshesAsTexturesDirty())}get backgroundRefractionTexture(){return this._backgroundRefractionTexture}set backgroundRefractionTexture(e){this._backgroundRefractionTexture=e,this._markAllSubMeshesAsTexturesDirty()}get refractionHighQualityBlur(){return this._refractionHighQualityBlur}set refractionHighQualityBlur(e){this._refractionHighQualityBlur!==e&&(this._refractionHighQualityBlur=e,this.markAsDirty(1))}get realTimeFiltering(){return this._realTimeFiltering}set realTimeFiltering(e){this._realTimeFiltering=e,this.markAsDirty(1)}get realTimeFilteringQuality(){return this._realTimeFilteringQuality}set realTimeFilteringQuality(e){this._realTimeFilteringQuality=e,this.markAsDirty(1)}get fuzzSampleNumber(){return this._fuzzSampleNumber}set fuzzSampleNumber(e){this._fuzzSampleNumber=e,this.markAsDirty(1)}get canRenderToMRT(){return!0}get debugMode(){return F(this,Q,`f`)}set debugMode(e){N(this,Q,e,`f`)}constructor(i,a,c=!1){super(i,a,void 0,c||e.ForceGLSL),t.set(this,(k(this,$),k(this,lo,void 0))),this._baseWeight=(k(this,uo),new V(`base_weight`,1,`vBaseWeight`,1)),n.set(this,k(this,po,void 0)),this._baseWeightTexture=(k(this,mo),new H(`base_weight`,`baseWeight`,`BASE_WEIGHT`)),r.set(this,k(this,go,void 0)),this._baseColor=(k(this,_o),new V(`base_color`,d.White(),`vBaseColor`,4)),o.set(this,k(this,ts,void 0)),this._baseColorTexture=(k(this,ns),new H(`base_color`,`baseColor`,`BASE_COLOR`)),s.set(this,k(this,is,void 0)),this._baseDiffuseRoughness=(k(this,as),new V(`base_diffuse_roughness`,0,`vBaseDiffuseRoughness`,1)),l.set(this,k(this,ss,void 0)),this._baseDiffuseRoughnessTexture=(k(this,cs),new H(`base_diffuse_roughness`,`baseDiffuseRoughness`,`BASE_DIFFUSE_ROUGHNESS`)),u.set(this,k(this,us,void 0)),this._baseMetalness=(k(this,ds),new V(`base_metalness`,0,`vReflectanceInfo`,4,0)),f.set(this,k(this,ps,void 0)),this._baseMetalnessTexture=(k(this,ms),new H(`base_metalness`,`baseMetalness`,`BASE_METALNESS`)),D.set(this,k(this,gs,void 0)),this._specularWeight=(k(this,_s),new V(`specular_weight`,1,`vReflectanceInfo`,4,3)),this._specularWeightTexture=new H(`specular_weight`,`specularWeight`,`SPECULAR_WEIGHT`),h.set(this,k(this,tc,void 0)),this._specularColor=(k(this,nc),new V(`specular_color`,d.White(),`vSpecularColor`,4)),this._specularColorTexture=new H(`specular_color`,`specularColor`,`SPECULAR_COLOR`),E.set(this,k(this,ic,void 0)),this._specularRoughness=(k(this,ac),new V(`specular_roughness`,.3,`vReflectanceInfo`,4,1)),v.set(this,k(this,sc,void 0)),this._specularRoughnessTexture=(k(this,cc),new H(`specular_roughness`,`specularRoughness`,`SPECULAR_ROUGHNESS`)),y.set(this,k(this,uc,void 0)),this._specularRoughnessAnisotropy=(k(this,dc),new V(`specular_roughness_anisotropy`,0,`vSpecularAnisotropy`,3,2)),ne.set(this,k(this,pc,void 0)),this._specularRoughnessAnisotropyTexture=(k(this,mc),new H(`specular_roughness_anisotropy`,`specularRoughnessAnisotropy`,`SPECULAR_ROUGHNESS_ANISOTROPY`)),re.set(this,k(this,gc,void 0)),this._specularIor=(k(this,_c),new V(`specular_ior`,1.5,`vReflectanceInfo`,4,2)),oe.set(this,k(this,tl,void 0)),this._transmissionWeight=(k(this,nl),new V(`transmission_weight`,0,`vTransmissionWeight`,1)),b.set(this,k(this,il,void 0)),this._transmissionWeightTexture=(k(this,al),new H(`transmission_weight`,`transmissionWeight`,`TRANSMISSION_WEIGHT`)),le.set(this,k(this,sl,void 0)),this._transmissionColor=(k(this,ll),new V(`transmission_color`,d.White(),`vTransmissionColor`,3,0)),ue.set(this,k(this,dl,void 0)),this._transmissionColorTexture=(k(this,fl),new H(`transmission_color`,`transmissionColor`,`TRANSMISSION_COLOR`)),pe.set(this,k(this,ml,void 0)),this._transmissionDepth=(k(this,hl),new V(`transmission_depth`,0,`vTransmissionDepth`,1,0)),me.set(this,k(this,_l,void 0)),this._transmissionDepthTexture=(k(this,eu),new H(`transmission_depth`,`transmissionDepth`,`TRANSMISSION_DEPTH`)),x.set(this,k(this,nu,void 0)),this._transmissionScatter=(k(this,ru),new V(`transmission_scatter`,d.Black(),`vTransmissionScatter`,3,0)),_e.set(this,k(this,ou,void 0)),this._transmissionScatterTexture=(k(this,su),new H(`transmission_scatter`,`transmissionScatter`,`TRANSMISSION_SCATTER`)),et.set(this,k(this,lu,void 0)),this._transmissionScatterAnisotropy=(k(this,uu),new V(`transmission_scatter_anisotropy`,0,`vTransmissionScatterAnisotropy`,1,0)),nt.set(this,k(this,fu,void 0)),this._transmissionDispersionScale=(k(this,pu),new V(`transmission_dispersion_scale`,0,`vTransmissionDispersionScale`,1,0)),at.set(this,k(this,hu,void 0)),this._transmissionDispersionScaleTexture=(k(this,gu),new H(`transmission_dispersion_scale`,`transmissionDispersionScale`,`TRANSMISSION_DISPERSION_SCALE`)),ot.set(this,k(this,ed,void 0)),this._transmissionDispersionAbbeNumber=(k(this,td),new V(`transmission_dispersion_abbe_number`,20,`vTransmissionDispersionAbbeNumber`,1,0)),lt.set(this,k(this,rd,void 0)),this._subsurfaceWeight=(k(this,id),new V(`subsurface_weight`,0,`vSubsurfaceWeight`,1,0,`SUBSURFACE_SLAB`)),ut.set(this,k(this,od,void 0)),this._subsurfaceWeightTexture=(k(this,sd),new H(`subsurface_weight`,`subsurfaceWeight`,`SUBSURFACE_WEIGHT`)),dt.set(this,k(this,ld,void 0)),this._subsurfaceColor=(k(this,ud),new V(`subsurface_color`,new d(.8,.8,.8),`vSubsurfaceColor`,3,0,`SUBSURFACE_SLAB`)),mt.set(this,k(this,fd,void 0)),this._subsurfaceColorTexture=(k(this,pd),new H(`subsurface_color`,`subsurfaceColor`,`SUBSURFACE_COLOR`)),ht.set(this,k(this,hd,void 0)),this._subsurfaceRadius=(k(this,gd),new V(`subsurface_radius`,.1,`vSubsurfaceRadius`,1,0,`SUBSURFACE_SLAB`)),_t.set(this,k(this,ef,void 0)),this._subsurfaceRadiusScale=(k(this,tf),new V(`subsurface_radius_scale`,new d(1,.5,.25),`vSubsurfaceRadiusScale`,3,0,`SUBSURFACE_SLAB`)),en.set(this,k(this,rf,void 0)),this._subsurfaceRadiusScaleTexture=(k(this,af),new H(`subsurface_radius_scale`,`subsurfaceRadiusScale`,`SUBSURFACE_RADIUS_SCALE`)),tn.set(this,k(this,sf,void 0)),this._subsurfaceScatterAnisotropy=(k(this,cf),new V(`subsurface_scatter_anisotropy`,0,`vSubsurfaceScatterAnisotropy`,1,0,`SUBSURFACE_SLAB`)),rn.set(this,k(this,uf,void 0)),this._coatWeight=(k(this,df),new V(`coat_weight`,0,`vCoatWeight`,1,0)),an.set(this,k(this,pf,void 0)),this._coatWeightTexture=(k(this,mf),new H(`coat_weight`,`coatWeight`,`COAT_WEIGHT`)),sn.set(this,k(this,gf,void 0)),this._coatColor=(k(this,_f),new V(`coat_color`,d.White(),`vCoatColor`,3,0)),U.set(this,k(this,tp,void 0)),this._coatColorTexture=(k(this,np),new H(`coat_color`,`coatColor`,`COAT_COLOR`)),ln.set(this,k(this,ip,void 0)),this._coatRoughness=(k(this,ap),new V(`coat_roughness`,0,`vCoatRoughness`,1,0)),T.set(this,k(this,sp,void 0)),this._coatRoughnessTexture=(k(this,cp),new H(`coat_roughness`,`coatRoughness`,`COAT_ROUGHNESS`)),fn.set(this,k(this,up,void 0)),this._coatRoughnessAnisotropy=(k(this,dp),new V(`coat_roughness_anisotropy`,0,`vCoatRoughnessAnisotropy`,1)),pn.set(this,k(this,pp,void 0)),this._coatRoughnessAnisotropyTexture=(k(this,mp),new H(`coat_roughness_anisotropy`,`coatRoughnessAnisotropy`,`COAT_ROUGHNESS_ANISOTROPY`)),X.set(this,k(this,gp,void 0)),this._coatIor=(k(this,_p),new V(`coat_ior`,1.5,`vCoatIor`,1,0)),gn.set(this,k(this,tm,void 0)),this._coatDarkening=(k(this,nm),new V(`coat_darkening`,1,`vCoatDarkening`,1,0)),_n.set(this,k(this,im,void 0)),this._coatDarkeningTexture=(k(this,am),new H(`coat_darkening`,`coatDarkening`,`COAT_DARKENING`)),this.useCoatRoughnessFromWeightTexture=!1,nr.set(this,k(this,sm,void 0)),this._fuzzWeight=(k(this,cm),new V(`fuzz_weight`,0,`vFuzzWeight`,1,0)),Z.set(this,k(this,um,void 0)),this._fuzzWeightTexture=(k(this,dm),new H(`fuzz_weight`,`fuzzWeight`,`FUZZ_WEIGHT`)),ir.set(this,k(this,pm,void 0)),this._fuzzColor=(k(this,mm),new V(`fuzz_color`,d.White(),`vFuzzColor`,3,0)),O.set(this,k(this,gm,void 0)),this._fuzzColorTexture=(k(this,_m),new H(`fuzz_color`,`fuzzColor`,`FUZZ_COLOR`)),ar.set(this,k(this,th,void 0)),this._fuzzRoughness=(k(this,nh),new V(`fuzz_roughness`,.5,`vFuzzRoughness`,1,0)),or.set(this,k(this,ih,void 0)),this._fuzzRoughnessTexture=(k(this,ah),new H(`fuzz_roughness`,`fuzzRoughness`,`FUZZ_ROUGHNESS`)),cr.set(this,k(this,sh,void 0)),this._geometryThinWalled=(k(this,ch),new V(`geometry_thin_walled`,0,`vGeometryThinWalled`,1,0)),ur.set(this,k(this,uh,void 0)),this._geometryNormalTexture=(k(this,dh),new H(`geometry_normal`,`geometryNormal`,`GEOMETRY_NORMAL`)),dr.set(this,k(this,ph,void 0)),this._geometryTangent=(k(this,mh),new V(`geometry_tangent`,new on(1,0),`vSpecularAnisotropy`,3,0)),mr.set(this,k(this,gh,void 0)),this._geometryTangentTexture=(k(this,_h),new H(`geometry_tangent`,`geometryTangent`,`GEOMETRY_TANGENT`)),hr.set(this,k(this,tg,void 0)),this._geometryCoatNormalTexture=(k(this,ng),new H(`geometry_coat_normal`,`geometryCoatNormal`,`GEOMETRY_COAT_NORMAL`)),_r.set(this,k(this,ig,void 0)),this._geometryCoatTangent=(k(this,ag),new V(`geometry_coat_tangent`,new on(1,0),`vGeometryCoatTangent`,2,0)),ei.set(this,k(this,sg,void 0)),this._geometryCoatTangentTexture=(k(this,cg),new H(`geometry_coat_tangent`,`geometryCoatTangent`,`GEOMETRY_COAT_TANGENT`)),ti.set(this,k(this,ug,void 0)),this._geometryOpacity=(k(this,dg),new V(`geometry_opacity`,1,`vBaseColor`,4,3)),ni.set(this,k(this,pg,void 0)),this._geometryOpacityTexture=(k(this,mg),new H(`geometry_opacity`,`geometryOpacity`,`GEOMETRY_OPACITY`)),M.set(this,k(this,gg,void 0)),this._geometryThickness=(k(this,_g),new V(`geometry_thickness`,1,`vGeometryThickness`,1,0)),ii.set(this,k(this,t_,void 0)),this._geometryThicknessTexture=(k(this,n_),new H(`geometry_thickness`,`geometryThickness`,`GEOMETRY_THICKNESS`)),oi.set(this,k(this,i_,void 0)),this._emissionLuminance=(k(this,a_),new V(`emission_luminance`,1,`vLightingIntensity`,4,1)),si.set(this,k(this,s_,void 0)),this._emissionColor=(k(this,c_),new V(`emission_color`,d.Black(),`vEmissionColor`,3)),li.set(this,k(this,u_,void 0)),this._emissionColorTexture=(k(this,d_),new H(`emission_color`,`emissionColor`,`EMISSION_COLOR`)),di.set(this,k(this,p_,void 0)),this._thinFilmWeight=(k(this,m_),new V(`thin_film_weight`,0,`vThinFilmWeight`,1,0)),pi.set(this,k(this,g_,void 0)),this._thinFilmWeightTexture=(k(this,__),new H(`thin_film_weight`,`thinFilmWeight`,`THIN_FILM_WEIGHT`)),hi.set(this,k(this,t1,void 0)),this._thinFilmThickness=(k(this,n1),new V(`thin_film_thickness`,.5,`vThinFilmThickness`,2,0)),gi.set(this,k(this,i1,void 0)),this._thinFilmThicknessMin=(k(this,a1),new V(`thin_film_thickness_min`,0,`vThinFilmThickness`,2,1)),_i.set(this,k(this,s1,void 0)),this._thinFilmThicknessTexture=(k(this,c1),new H(`thin_film_thickness`,`thinFilmThickness`,`THIN_FILM_THICKNESS`)),I.set(this,k(this,u1,void 0)),this._thinFilmIor=(k(this,d1),new V(`thin_film_ior`,1.4,`vThinFilmIor`,1,0)),ta.set(this,k(this,p1,void 0)),this._ambientOcclusionTexture=(k(this,m1),new H(`ambient_occlusion`,`ambientOcclusion`,`AMBIENT_OCCLUSION`)),this._sssQuality=e.SSS_QUALITY_MEDIUM,this._sssIrradianceTexture=null,this._sssDepthTexture=null,this._uniformsList={},this._uniformsArray=[],this._samplersList={},this._samplerDefines={},na.set(this,k(this,g1,1)),ra.set(this,(k(this,_1),k(this,t0,1))),aa.set(this,(k(this,n0),k(this,i0,!1))),sa.set(this,(k(this,a0),k(this,s0,!1))),ca.set(this,(k(this,c0),k(this,u0,.4))),la.set(this,(k(this,d0),k(this,p0,!1))),ua.set(this,(k(this,m0),k(this,g0,!1))),da.set(this,(k(this,_0),k(this,rv,!1))),fa.set(this,(k(this,iv),k(this,ov,!1))),pa.set(this,(k(this,sv),k(this,lv,!1))),ma.set(this,(k(this,uv),k(this,fv,.05))),ga.set(this,(k(this,pv),k(this,hv,!1))),eo.set(this,(k(this,gv),k(this,ey,!1))),B.set(this,(k(this,ty),k(this,ry,4))),no.set(this,(k(this,iy),k(this,oy,!1))),ro.set(this,(k(this,sy),k(this,ly,!1))),w.set(this,(k(this,uy),k(this,fy,!1))),W.set(this,(k(this,py),k(this,hy,!1))),oo.set(this,(k(this,gy),k(this,e2,!1))),G.set(this,(k(this,t2),k(this,r2,null))),K.set(this,(k(this,i2),k(this,o2,!1))),q.set(this,(k(this,s2),k(this,l2,!1))),J.set(this,(k(this,u2),k(this,f2,!0))),Y.set(this,(k(this,p2),k(this,h2,!0))),_.set(this,(k(this,g2),k(this,e4,!1))),p.set(this,(k(this,t4),k(this,r4,!1))),this._lightingInfos=(k(this,i4),new m(this.directIntensity,1,this.environmentIntensity,1)),this._radianceTexture=null,this._useSpecularWeightFromAlpha=!1,this._specularWeightTextureFromAlpha=null,this._packingSpecularWeight=!1,this._useSpecularWeightFromSpecularColorTexture=!1,this._useSpecularRoughnessAnisotropyFromTangentTexture=!1,this._useCoatRoughnessAnisotropyFromTangentTexture=!1,this._useCoatRoughnessFromGreenChannel=!1,this._useGltfStyleAnisotropy=!1,this._useFuzzRoughnessFromTextureAlpha=!1,this._useSubsurfaceWeightFromTextureAlpha=!1,this._useHorizonOcclusion=!0,this._useRadianceOcclusion=!0,this._useAlphaFromBaseColorTexture=!1,this._useAmbientOcclusionFromMetallicTextureRed=!1,this._useRoughnessFromMetallicTextureGreen=!1,this._useMetallicFromMetallicTextureBlue=!1,this._useThinFilmThicknessFromTextureGreen=!1,this._useGeometryThicknessFromGreenChannel=!1,this._lightFalloff=C.LIGHTFALLOFF_PHYSICAL,this._useObjectSpaceNormalMap=!1,this._useParallax=!1,this._useParallaxOcclusion=!1,this._parallaxScaleBias=.05,this._disableLighting=!1,this._maxSimultaneousLights=4,this._invertNormalMapX=!1,this._invertNormalMapY=!1,this._twoSidedLighting=!1,this._alphaCutOff=.4,this._useAlphaFresnel=!1,this._useLinearAlphaFresnel=!1,this._environmentBRDFTexture=null,this._environmentFuzzBRDFTexture=null,this._backgroundRefractionTexture=null,this._refractionHighQualityBlur=!0,this._forceIrradianceInFragment=!1,this._realTimeFiltering=!1,this._realTimeFilteringQuality=8,this._fuzzSampleNumber=4,this._forceNormalForward=!1,this._enableSpecularAntiAliasing=!1,this._renderTargets=new st(16),this._unlit=!1,this._applyDecalMapAfterDetailMap=!1,this._debugMode=0,this._breakShaderLoadedCheck=!1,this._vertexPullingMetadata=null,Q.set(this,k(this,o4,0)),this.debugLimit=(k(this,s4),-1),this.debugFactor=1,this._cacheHasRenderTargetTextures=!1,this._transparencyMode=C.MATERIAL_OPAQUE,this.getScene()&&!this.getScene()?.getEngine().isWebGPU&&this.getScene().getEngine().webGLVersion<2&&oa.Error(`OpenPBRMaterial: WebGL 2.0 or above is required for this material.`),e._noiseTextures[this.getScene().uniqueId]||(e._noiseTextures[this.getScene().uniqueId]=new lr(rt.GetAssetUrl(`https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png`),this.getScene(),!1,!0,1),this.getScene().onDisposeObservable.addOnce(()=>{e._noiseTextures[this.getScene().uniqueId]?.dispose(),delete e._noiseTextures[this.getScene().uniqueId]})),this._attachImageProcessingConfiguration(null),this.getRenderTargetTextures=()=>(this._renderTargets.reset(),j.ReflectionTextureEnabled&&this._radianceTexture&&this._radianceTexture.isRenderTarget&&this._renderTargets.push(this._radianceTexture),j.RefractionTextureEnabled&&this._backgroundRefractionTexture&&this._backgroundRefractionTexture.isRenderTarget&&this._renderTargets.push(this._backgroundRefractionTexture),this._eventInfo.renderTargets=this._renderTargets,this._callbackPluginEventFillRenderTargetTextures(this._eventInfo),this._renderTargets),this._environmentBRDFTexture=er(this.getScene()),this._environmentFuzzBRDFTexture=de(this.getScene()),this.prePassConfiguration=new ie,this._propertyList={};for(let e of Object.getOwnPropertyNames(this)){let t=this[e];t instanceof V&&(this._propertyList[e]=t)}Object.keys(this._propertyList).forEach(e=>{let t=this._propertyList[e],n=this._uniformsList[t.targetUniformName];n?n.numComponents===t.targetUniformComponentNum?n.requiredDefine!==t.requiredDefine&&(n.requiredDefine=void 0):oa.Error(`Uniform ${t.targetUniformName} already exists of size ${n.numComponents}, but trying to set it to ${t.targetUniformComponentNum}.`):(n=new to(t.targetUniformName,t.targetUniformComponentNum),n.requiredDefine=t.requiredDefine,this._uniformsList[t.targetUniformName]=n),n.firstLinkedKey===``&&(n.firstLinkedKey=t.name),n.linkedProperties[t.name]=t}),this._uniformsArray=Object.values(this._uniformsList),this._samplersList={};for(let e of Object.getOwnPropertyNames(this)){let t=this[e];t instanceof H&&(this._samplersList[e]=t)}for(let e in this._samplersList){let t=this._samplersList[e].textureDefine;this._samplerDefines[t]={type:`boolean`,default:!1},this._samplerDefines[t+`DIRECTUV`]={type:`number`,default:0},this._samplerDefines[t+`_GAMMA`]={type:`boolean`,default:!1}}this._baseWeight,this._baseWeightTexture,this._baseColor,this._baseColorTexture,this._baseDiffuseRoughness,this._baseDiffuseRoughnessTexture,this._baseMetalness,this._baseMetalnessTexture,this._specularWeight,this._specularWeightTexture,this._specularColor,this._specularColorTexture,this._specularRoughness,this._specularIor,this._specularRoughnessTexture,this._specularRoughnessAnisotropy,this._specularRoughnessAnisotropyTexture,this._transmissionWeight,this._transmissionWeightTexture,this._transmissionColor,this._transmissionColorTexture,this._transmissionDepth,this._transmissionDepthTexture,this._transmissionScatter,this._transmissionScatterTexture,this._transmissionScatterAnisotropy,this._transmissionDispersionScale,this._transmissionDispersionScaleTexture,this._transmissionDispersionAbbeNumber,this._subsurfaceWeight,this._subsurfaceWeightTexture,this._subsurfaceColor,this._subsurfaceColorTexture,this._subsurfaceRadius,this._subsurfaceRadiusScale,this._subsurfaceRadiusScaleTexture,this._subsurfaceScatterAnisotropy,this._coatWeight,this._coatWeightTexture,this._coatColor,this._coatColorTexture,this._coatRoughness,this._coatRoughnessTexture,this._coatRoughnessAnisotropy,this._coatRoughnessAnisotropyTexture,this._coatIor,this._coatDarkening,this._coatDarkeningTexture,this._fuzzWeight,this._fuzzWeightTexture,this._fuzzColor,this._fuzzColorTexture,this._fuzzRoughness,this._fuzzRoughnessTexture,this._geometryThinWalled,this._geometryNormalTexture,this._geometryTangent,this._geometryTangentTexture,this._geometryCoatNormalTexture,this._geometryCoatTangent,this._geometryCoatTangentTexture,this._geometryOpacity,this._geometryOpacityTexture,this._geometryThickness,this._geometryThicknessTexture,this._thinFilmWeight,this._thinFilmWeightTexture,this._thinFilmThickness,this._thinFilmThicknessMin,this._thinFilmThicknessTexture,this._thinFilmIor,this._emissionLuminance,this._emissionColor,this._emissionColorTexture,this._ambientOcclusionTexture}get hasRenderTargetTextures(){return j.ReflectionTextureEnabled&&this._radianceTexture&&this._radianceTexture.isRenderTarget||j.RefractionTextureEnabled&&this._backgroundRefractionTexture&&this._backgroundRefractionTexture.isRenderTarget?!0:this._cacheHasRenderTargetTextures}get isPrePassCapable(){return!this.disableDepthWrite}getClassName(){return`OpenPBRMaterial`}get transparencyMode(){return this._transparencyMode}set transparencyMode(e){this._transparencyMode!==e&&(this._transparencyMode=e,this._markAllSubMeshesAsTexturesAndMiscDirty())}_shouldUseAlphaFromBaseColorTexture(){return this.baseColorTexture!=null&&this.baseColorTexture.hasAlpha&&this._useAlphaFromBaseColorTexture&&this._transparencyMode!==C.MATERIAL_OPAQUE}_hasAlphaChannel(){return this.baseColorTexture!=null&&this.baseColorTexture.hasAlpha&&this._useAlphaFromBaseColorTexture||this.geometryOpacityTexture!=null}getAlphaTestTexture(){return!this.getScene().texturesEnabled||this.geometryOpacityTexture?null:this._shouldUseAlphaFromBaseColorTexture()?this.baseColorTexture:null}_getRedChannelAlphaTestTexture(){return this.getScene().texturesEnabled?this.geometryOpacityTexture:null}_alphaTestsAllPassesAlike(){return!0}_getAlphaTestFactor(){let e=this.getScene().getEngine(),t=this.textureRepetitionMode!==0&&(e.version>1||e.isWebGPU);if(this.customShaderNameResolve||t||this.debugMode===88)return 1;let n=this._getRedChannelAlphaTestTexture();return n?this.geometryOpacity*n.level:this.geometryOpacity}needAlphaBlending(){return this.geometryOpacity<1||this.geometryOpacityTexture!=null}needAlphaBlendingForMesh(e){return this.geometryOpacity<1||this.geometryOpacityTexture!=null||super.needAlphaBlendingForMesh(e)}clone(t,n=!0,r=``){let i=ft.Clone(()=>new e(t,this.getScene()),this,{cloneTexturesOnlyOnce:n});return i.id=t,i.name=t,this.stencil.copyTo(i.stencil),this._clonePlugins(i,r),i}serialize(){let e=super.serialize();return e.customType=`BABYLON.OpenPBRMaterial`,e}static Parse(t,n,r){let i=ft.Parse(()=>new e(t.name,n),t,n,r);return t.stencil&&i.stencil.parse(t.stencil,n,r),C._ParsePlugins(t,i,n,r),i}forceCompilation(e,t,n){let r={clipPlane:!1,useInstances:!1,...n};this._uniformBufferLayoutBuilt||this.buildUniformLayout(),this._callbackPluginEventGeneric(4,this._eventInfo),(()=>{if(this._breakShaderLoadedCheck)return;let n=new io({...this._eventInfo.defineNames||{},...this._samplerDefines||{}}),i=this._prepareEffect(e,e,n,void 0,void 0,r.useInstances,r.clipPlane);this._notifyEffectCreated(i,null),i.isReady()?t&&t(this):i.onCompileObservable.add(()=>{t&&t(this)})})()}isReadyForSubMesh(t,n,r){this._uniformBufferLayoutBuilt||this.buildUniformLayout();let i=n._drawWrapper;if(i.effect&&this.isFrozen&&i._wasPreviouslyReady&&i._wasPreviouslyUsingInstances===r)return!0;n.materialDefines||=(this._callbackPluginEventGeneric(4,this._eventInfo),new io({...this._eventInfo.defineNames||{},...this._samplerDefines||{}}));let a=n.materialDefines;if(this._isReadyForSubMesh(n))return!0;let o=this.getScene(),s=o.getEngine();if(a._areTexturesDirty&&(this._eventInfo.hasRenderTargetTextures=!1,this._callbackPluginEventHasRenderTargetTextures(this._eventInfo),this._cacheHasRenderTargetTextures=this._eventInfo.hasRenderTargetTextures,o.texturesEnabled)){for(let e in this._samplersList){let t=this._samplersList[e];if(t.value&&!t.value.isReadyOrNotBlocking())return!1}let t=this._getRadianceTexture();if(t&&j.ReflectionTextureEnabled){if(!t.isReadyOrNotBlocking())return!1;if(t.irradianceTexture){if(!t.irradianceTexture.isReadyOrNotBlocking())return!1}else if(!t.sphericalPolynomial&&t.getInternalTexture()?._sphericalPolynomialPromise)return!1}if(this._environmentBRDFTexture&&j.ReflectionTextureEnabled&&!this._environmentBRDFTexture.isReady()||this._environmentFuzzBRDFTexture&&j.ReflectionTextureEnabled&&!this._environmentFuzzBRDFTexture.isReady()||this._backgroundRefractionTexture&&j.RefractionTextureEnabled&&!this._backgroundRefractionTexture.isReadyOrNotBlocking()||e._noiseTextures[o.uniqueId]&&!e._noiseTextures[o.uniqueId].isReady()||this._sssIrradianceTexture&&this._sssDepthTexture&&(!this._sssIrradianceTexture.isReady()||!this._sssDepthTexture.isReady()))return!1}if(this._eventInfo.isReadyForSubMesh=!0,this._eventInfo.defines=a,this._eventInfo.subMesh=n,this._callbackPluginEventIsReadyForSubMesh(this._eventInfo),!this._eventInfo.isReadyForSubMesh||a._areImageProcessingDirty&&this._imageProcessingConfiguration&&!this._imageProcessingConfiguration.isReady())return!1;if(a.AREALIGHTUSED){for(let e=0;e<t.lightSources.length;e++)if(!t.lightSources[e]._isReady())return!1}if(!s.getCaps().standardDerivatives&&!t.isVerticesDataPresent(S.NormalKind)&&(t.createNormals(!0),oa.Warn(`OpenPBRMaterial: Normals have been created for the mesh: `+t.name)),!ee(o,t,this._maxSimultaneousLights,this._disableLighting))return!1;let c=n.effect,l=a._areLightsDisposed,u=this._prepareEffect(t,n.getRenderingMesh(),a,this.onCompiled,this.onError,r,null),d=!1;if(u){if(this._notifyEffectCreated(u,n),this.allowShaderHotSwapping&&c&&!u.isReady()){if(a.markAsUnprocessed(),d=this.isFrozen,l)return a._areLightsDisposed=!0,!1}else o.resetCachedMaterial(),n.setEffect(u,a,this._materialContext)}return!n.effect||!n.effect.isReady()?!1:(a._renderId=o.getRenderId(),i._wasPreviouslyReady=!d,i._wasPreviouslyUsingInstances=!!r,this._checkScenePerformancePriority(),!0)}_getMaterialBlockUniformBuffer(){return this._uniformBuffer}buildUniformLayout(){let e=this._uniformBuffer;e.addUniform(`vTangentSpaceParams`,2),e.addUniform(`vLightingIntensity`,4),e.addUniform(`pointSize`,1),e.addUniform(`vDebugMode`,2),e.addUniform(`renderTargetSize`,2),e.addUniform(`cameraInfo`,4),e.addUniform(`vTextureRepetitionHexTilingParams`,4),e.addUniform(`backgroundRefractionMatrix`,16),e.addUniform(`vBackgroundRefractionInfos`,3),pr(e,!0,!0,!0,!0,!0),Object.values(this._uniformsList).forEach(t=>{e.addUniform(t.name,t.numComponents)}),Object.values(this._samplersList).forEach(t=>{e.addUniform(t.samplerInfoName,2),e.addUniform(t.samplerMatrixName,16)}),super.buildUniformLayout()}bindPropertiesForSubMesh(e,t,n,r){if(this.geometryThickness===0)e.updateFloat(`vGeometryThickness`,0);else{r.getRenderingMesh().getWorldMatrix().decompose(z.Vector3[0]);let t=Math.max(Math.abs(z.Vector3[0].x),Math.abs(z.Vector3[0].y),Math.abs(z.Vector3[0].z));e.updateFloat(`vGeometryThickness`,this.geometryThickness*t)}}bindForSubMesh(t,n,r){let i=this.getScene(),o=r.materialDefines;if(!o)return;let s=r.effect;if(!s)return;this._activeEffect=s,n.getMeshUniformBuffer().bindToEffect(s,`Mesh`),n.transferToEffect(t);let c=i.getEngine();this._uniformBuffer.bindToEffect(s,`Material`),this.prePassConfiguration.bindForSubMesh(this._activeEffect,i,n,t,this.isFrozen),nn.Bind(c.currentRenderPassId,this._activeEffect,n,t,this);let l=i.activeCamera;l?this._uniformBuffer.updateFloat4(`cameraInfo`,l.minZ,l.maxZ,0,0):this._uniformBuffer.updateFloat4(`cameraInfo`,0,0,0,0);let u=this.textureRepetitionHexTilingParams;this._uniformBuffer.updateFloat4(`vTextureRepetitionHexTilingParams`,u[0],u[1],u[2],u[3]),this._eventInfo.subMesh=r,this._callbackPluginEventHardBindForSubMesh(this._eventInfo),o.OBJECTSPACE_NORMALMAP&&(t.toNormalMatrix(this._normalMatrix),this.bindOnlyNormalMatrix(this._normalMatrix));let f=this._mustRebind(i,s,r,n.visibility),D=c._features.needToAlwaysBindUniformBuffers;g(n,this._activeEffect,this.prePassConfiguration),this._vertexPullingMetadata&&ci(this._activeEffect,this._vertexPullingMetadata);let m=this._uniformBuffer;if(f){this.bindViewProjection(s);let t=this._getRadianceTexture();if(!m.useUbo||!this.isFrozen||!m.isSync||r._drawWrapper._forceRebindOnNextCall){if(i.texturesEnabled){for(let e in this._samplersList){let t=this._samplersList[e];t.value&&(m.updateFloat2(t.samplerInfoName,t.value.coordinatesIndex,t.value.level),te(t.value,m,t.samplerPrefix))}(this.geometryNormalTexture||this.geometryCoatNormalTexture)&&(i._mirroredCameraPosition?m.updateFloat2(`vTangentSpaceParams`,this._invertNormalMapX?1:-1,this._invertNormalMapY?1:-1):m.updateFloat2(`vTangentSpaceParams`,this._invertNormalMapX?-1:1,this._invertNormalMapY?-1:1)),sr(i,o,m,d.White(),t,this.realTimeFiltering,!0,!0,!0,!0,!0)}this.pointsCloud&&m.updateFloat(`pointSize`,this.pointSize);let e=this._uniformsArray;for(let t=0,n=e.length;t<n;t++){let n=e[t];(n.requiredDefine===void 0||o[n.requiredDefine])&&(n.numComponents===4?(n.populateVectorFromLinkedProperties(z.Vector4[0]),m.updateVector4(n.name,z.Vector4[0])):n.numComponents===3?(n.populateVectorFromLinkedProperties(z.Vector3[0]),m.updateVector3(n.name,z.Vector3[0])):n.numComponents===2?(n.populateVectorFromLinkedProperties(z.Vector2[0]),m.updateFloat2(n.name,z.Vector2[0].x,z.Vector2[0].y)):n.numComponents===1&&m.updateFloat(n.name,n.linkedProperties[n.firstLinkedKey].value))}this._lightingInfos.x=this.directIntensity,this._lightingInfos.y=this.emissionLuminance,this._lightingInfos.z=this.environmentIntensity*i.environmentIntensity,this._lightingInfos.w=1,m.updateVector4(`vLightingIntensity`,this._lightingInfos),m.updateFloat2(`vDebugMode`,this.debugLimit,this.debugFactor)}if(i.texturesEnabled){for(let e in this._samplersList){let t=this._samplersList[e];t.value&&m.setTexture(t.samplerName,t.value)}if(a(i,o,m,t,this.realTimeFiltering),o.ENVIRONMENTBRDF&&m.setTexture(`environmentBrdfSampler`,this._environmentBRDFTexture),o.FUZZENVIRONMENTBRDF&&m.setTexture(`environmentFuzzBrdfSampler`,this._environmentFuzzBRDFTexture),o.REFRACTED_BACKGROUND&&(m.setTexture(`backgroundRefractionSampler`,(o.MULTIVIEW||o.REFRACTED_BACKGROUND_EYE_LAYERS)&&ce(s,`REFRACTED_BACKGROUND_EYE_LAYERS`)?this._backgroundRefractionTexture._eyeLayersTexture:this._backgroundRefractionTexture),m.updateMatrix(`backgroundRefractionMatrix`,this._backgroundRefractionTexture.getReflectionTextureMatrix()),z.Vector3[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width),0,0),m.updateVector3(`vBackgroundRefractionInfos`,z.Vector3[1])),(o.ANISOTROPIC||o.FUZZ||o.REFRACTED_BACKGROUND||o.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING)&&m.setTexture(`blueNoiseSampler`,e._noiseTextures[this.getScene().uniqueId]),o.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING&&this.sssIrradianceTexture&&this.sssDepthTexture){let e=this.sssIrradianceTexture.getSize().width,t=this.sssIrradianceTexture.getSize().height;m.setTexture(`sceneIrradianceSampler`,this.sssIrradianceTexture),m.setTexture(`sceneDepthSampler`,this.sssDepthTexture),m.updateFloat2(`renderTargetSize`,e,t)}}this.getScene().useOrderIndependentTransparency&&this.needAlphaBlendingForMesh(n)&&this.getScene().depthPeelingRenderer.bind(s),this._eventInfo.subMesh=r,this._callbackPluginEventBindForSubMesh(this._eventInfo),fi(this._activeEffect,this,i),this.bindEyePosition(s)}else D&&(this._needToBindSceneUbo=!0);this.bindPropertiesForSubMesh(this._uniformBuffer,i,i.getEngine(),r),(f||!this.isFrozen||D)&&i.lightsEnabled&&!this._disableLighting&&ri(i,n,this._activeEffect,o,this._maxSimultaneousLights),(f||!this.isFrozen)&&(this.bindView(s),ct(i,n,this._activeEffect,!0),o.NUM_MORPH_INFLUENCERS&&it(n,this._activeEffect),o.BAKED_VERTEX_ANIMATION_TEXTURE&&n.bakedVertexAnimationManager?.bind(s,o.INSTANCES),this._imageProcessingConfiguration.bind(this._activeEffect),tt(o,this._activeEffect,i)),this._afterBind(n,this._activeEffect,r),m.update()}getAnimatables(){let e=super.getAnimatables();for(let t in this._samplersList){let n=this._samplersList[t];n.value&&n.value.animations&&n.value.animations.length>0&&e.indexOf(n.value)===-1&&e.push(n.value)}return this._radianceTexture&&this._radianceTexture.animations&&this._radianceTexture.animations.length>0&&e.push(this._radianceTexture),e}getActiveTextures(){let e=super.getActiveTextures();for(let t in this._samplersList){let n=this._samplersList[t];n.value&&e.push(n.value)}return this._radianceTexture&&e.push(this._radianceTexture),e}hasTexture(e){if(super.hasTexture(e))return!0;for(let t in this._samplersList)if(this._samplersList[t].value===e)return!0;return this._radianceTexture===e||this._backgroundRefractionTexture===e}setPrePassRenderer(){return!1}dispose(e,t){if(this._breakShaderLoadedCheck=!0,t){this._environmentBRDFTexture&&this.getScene().openPBREnvironmentBRDFTexture!==this._environmentBRDFTexture&&this._environmentBRDFTexture.dispose(),this._environmentFuzzBRDFTexture&&this.getScene().environmentFuzzBRDFTexture!==this._environmentFuzzBRDFTexture&&this._environmentFuzzBRDFTexture.dispose(),this._backgroundRefractionTexture=null;for(let e in this._samplersList)this._samplersList[e].value?.dispose();this._radianceTexture?.dispose()}this._renderTargets.dispose(),this._imageProcessingConfiguration&&this._imageProcessingObserver&&this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver),super.dispose(e,t)}_getRadianceTexture(){return this._radianceTexture?this._radianceTexture:this.getScene().environmentTexture}_prepareEffect(t,n,r,i=null,a=null,o=null,s=null){if(this._prepareDefines(t,n,r,o,s),!r.isDirty)return null;r.markAsProcessed();let l=this.getScene().getEngine(),u=new fr,d=0,f=-1;if(r.SHADOWS)for(let e=0;e<this._maxSimultaneousLights&&r[`LIGHT`+e];e++)r[`SHADOW`+e]&&(f=d,u.addFallback(f,`SHADOW`+e),r[`SHADOWCSM`+e]&&u.addFallback(f,`SHADOWCSM`+e));f>=0&&d++,r.USESPHERICALINVERTEX&&u.addFallback(d++,`USESPHERICALINVERTEX`),r.FOG&&u.addFallback(d,`FOG`),r.SPECULARAA&&u.addFallback(d,`SPECULARAA`),r.POINTSIZE&&u.addFallback(d,`POINTSIZE`),r.LOGARITHMICDEPTH&&u.addFallback(d,`LOGARITHMICDEPTH`),r.PARALLAX&&u.addFallback(d,`PARALLAX`),r.PARALLAX_RHS&&u.addFallback(d,`PARALLAX_RHS`),r.PARALLAXOCCLUSION&&u.addFallback(d++,`PARALLAXOCCLUSION`),r.ENVIRONMENTBRDF&&u.addFallback(d++,`ENVIRONMENTBRDF`),r.TANGENT&&u.addFallback(d++,`TANGENT`),d=Math.max(ha(r,u,this._maxSimultaneousLights,d),f+1),r.SPECULARTERM&&u.addFallback(d++,`SPECULARTERM`),r.USESPHERICALFROMREFLECTIONMAP&&u.addFallback(d++,`USESPHERICALFROMREFLECTIONMAP`),r.USEIRRADIANCEMAP&&u.addFallback(d++,`USEIRRADIANCEMAP`),r.NORMAL&&u.addFallback(d++,`NORMAL`),r.VERTEXCOLOR&&u.addFallback(d++,`VERTEXCOLOR`),r.MORPHTARGETS&&u.addFallback(d++,`MORPHTARGETS`),r.MULTIVIEW&&u.addFallback(f+1,`MULTIVIEW`);let D=[S.PositionKind];r.NORMAL&&D.push(S.NormalKind),r.TANGENT&&D.push(S.TangentKind);for(let e=1;e<=6;++e)r[`UV`+e]&&D.push(`uv${e===1?``:e}`);r.VERTEXCOLOR&&D.push(S.ColorKind),dn(D,t,r,u),se(D,r),cn(D,t,r),c(D,t,r);let m=`openpbr`,h=[`world`,`view`,`viewProjection`,`projection`,`vEyePosition`,`inverseProjection`,`renderTargetSize`,`vLightsType`,`visibility`,`vFogInfos`,`vFogColor`,`pointSize`,`mBones`,`normalMatrix`,`vLightingIntensity`,`logarithmicDepthConstant`,`vTangentSpaceParams`,`boneTextureInfo`,`vDebugMode`,`morphTargetTextureInfo`,`morphTargetTextureIndices`,`cameraInfo`,`vTextureRepetitionHexTilingParams`,`backgroundRefractionMatrix`,`vBackgroundRefractionInfos`];for(let e in this._uniformsList)h.push(e);let g=[`environmentBrdfSampler`,`boneSampler`,`morphTargets`,`oitDepthSampler`,`oitFrontColorSampler`,`areaLightsLTC1Sampler`,`areaLightsLTC2Sampler`];r.FUZZENVIRONMENTBRDF&&g.push(`environmentFuzzBrdfSampler`),r.REFRACTED_BACKGROUND&&g.push(`backgroundRefractionSampler`),(r.ANISOTROPIC||r.FUZZ||r.REFRACTED_BACKGROUND||r.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING)&&g.push(`blueNoiseSampler`),r.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING&&(g.push(`sceneIrradianceSampler`),g.push(`sceneDepthSampler`));for(let e in this._samplersList){let t=this._samplersList[e];g.push(t.samplerName),h.push(t.samplerInfoName),h.push(t.samplerMatrixName)}ia(h,g,!0);let E=[`Material`,`Scene`,`Mesh`],v={maxSimultaneousLights:this._maxSimultaneousLights,maxSimultaneousMorphTargets:r.NUM_MORPH_INFLUENCERS};if(this._eventInfo.fallbacks=u,this._eventInfo.fallbackRank=d,this._eventInfo.defines=r,this._eventInfo.uniforms=h,this._eventInfo.attributes=D,this._eventInfo.samplers=g,this._eventInfo.uniformBuffersNames=E,this._eventInfo.customCode=void 0,this._eventInfo.mesh=t,this._eventInfo.indexParameters=v,this._callbackPluginEventGeneric(128,this._eventInfo),nn.AddUniformsAndSamplers(h,g),ie.AddUniforms(h),ie.AddSamplers(g),ai(h),this._useVertexPulling){let e=n?.geometry;e&&(this._vertexPullingMetadata=mi(e),this._vertexPullingMetadata&&this._vertexPullingMetadata.forEach((e,t)=>{h.push(`vp_${t}_info`)}))}else this._vertexPullingMetadata=null;gr&&(gr.PrepareUniforms(h,r),gr.PrepareSamplers(g,r)),ui({uniformsNames:h,uniformBuffersNames:E,samplers:g,defines:r,maxSimultaneousLights:this._maxSimultaneousLights,shaderLanguage:this._shaderLanguage});let ee={};this.customShaderNameResolve&&(m=this.customShaderNameResolve(m,h,E,g,r,D,ee));let y=r.toString(),te=l.createEffect(m,{attributes:D,uniformsNames:h,uniformBuffersNames:E,samplers:g,defines:y,fallbacks:u,onCompiled:i,onError:a,indexParameters:v,processFinalCode:ee.processFinalCode,processCodeAfterIncludes:this._eventInfo.customCode,multiTarget:r.PREPASS,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:e._ShaderLoader.getLoadCallback(this._shaderLanguage)},l);return this._eventInfo.customCode=void 0,te}_prepareDefines(t,n,r,a=null,o=null){let s=n.hasThinInstances,c=this.getScene(),l=c.getEngine();fe(c,t,r,!0,this._maxSimultaneousLights,this._disableLighting),r._needNormals=!0,rr(c,r);let u=this.needAlphaBlendingForMesh(t)&&this.getScene().useOrderIndependentTransparency;if(i(c,r,this.canRenderToMRT&&!u),pt(c,r,u),nn.PrepareDefines(l.currentRenderPassId,t,r),r._areTexturesDirty){r._needUVs=!1;for(let e=1;e<=6;++e)r[`MAINUV`+e]=!1;if(c.texturesEnabled){for(let e in this._samplersList){let t=this._samplersList[e];t.value?(tr(t.value,r,t.textureDefine),r[t.textureDefine+`_GAMMA`]=t.value.gammaSpace):r[t.textureDefine]=!1}let e=this._getRadianceTexture(),t=this._forceIrradianceInFragment||this.realTimeFiltering||this._twoSidedLighting||l.getCaps().maxVaryingVectors<=8||this._baseDiffuseRoughnessTexture!=null;if(ea(c,e,r,this.realTimeFiltering,this.realTimeFilteringQuality,!t),this._baseMetalnessTexture&&(r.AOSTOREINMETALMAPRED=this._useAmbientOcclusionFromMetallicTextureRed),r.SPECULAR_WEIGHT_IN_ALPHA=this._useSpecularWeightFromAlpha,r.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE=this._useSpecularWeightFromSpecularColorTexture,r.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE=this._useSpecularRoughnessAnisotropyFromTangentTexture,r.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE=this._useCoatRoughnessAnisotropyFromTangentTexture,r.COAT_ROUGHNESS_FROM_GREEN_CHANNEL=this._useCoatRoughnessFromGreenChannel,r.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN=this._useRoughnessFromMetallicTextureGreen,r.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA=this._useFuzzRoughnessFromTextureAlpha,r.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA=this._useSubsurfaceWeightFromTextureAlpha,r.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE=this._useMetallicFromMetallicTextureBlue,r.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE=this._useThinFilmThicknessFromTextureGreen,r.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL=this._useGeometryThicknessFromGreenChannel,this.geometryNormalTexture?(this._useParallax&&this.baseColorTexture&&j.DiffuseTextureEnabled?(r.PARALLAX=!0,r.PARALLAX_RHS=c.useRightHandedSystem,r.PARALLAXOCCLUSION=!!this._useParallaxOcclusion):r.PARALLAX=!1,r.OBJECTSPACE_NORMALMAP=this._useObjectSpaceNormalMap):(r.PARALLAX=!1,r.PARALLAX_RHS=!1,r.PARALLAXOCCLUSION=!1,r.OBJECTSPACE_NORMALMAP=!1),this._environmentBRDFTexture&&j.ReflectionTextureEnabled?(r.ENVIRONMENTBRDF=!0,r.ENVIRONMENTBRDF_RGBD=this._environmentBRDFTexture.isRGBD):(r.ENVIRONMENTBRDF=!1,r.ENVIRONMENTBRDF_RGBD=!1),r.FUZZENVIRONMENTBRDF=!!this._environmentFuzzBRDFTexture,this.hasTransparency){r.REFRACTED_BACKGROUND=!!this._backgroundRefractionTexture&&j.RefractionTextureEnabled,r.REFRACTION_HIGH_QUALITY_BLUR=this._refractionHighQualityBlur,r.REFRACTED_LIGHTS=!0;let e=this._getRadianceTexture();e?(r.REFRACTED_ENVIRONMENT=j.RefractionTextureEnabled,r.REFRACTED_ENVIRONMENT_OPPOSITEZ=this.getScene().useRightHandedSystem?!e.invertZ:e.invertZ,r.REFRACTED_ENVIRONMENT_LOCAL_CUBE=e.isCube&&e.boundingBoxSize):r.REFRACTED_ENVIRONMENT=!1}else r.REFRACTED_BACKGROUND=!1,r.REFRACTED_LIGHTS=!1,r.REFRACTED_ENVIRONMENT=!1;r.ALPHA_FROM_BASE_COLOR_TEXTURE=!!this._shouldUseAlphaFromBaseColorTexture()}this._lightFalloff===C.LIGHTFALLOFF_STANDARD?(r.USEPHYSICALLIGHTFALLOFF=!1,r.USEGLTFLIGHTFALLOFF=!1):this._lightFalloff===C.LIGHTFALLOFF_GLTF?(r.USEPHYSICALLIGHTFALLOFF=!1,r.USEGLTFLIGHTFALLOFF=!0):(r.USEPHYSICALLIGHTFALLOFF=!0,r.USEGLTFLIGHTFALLOFF=!1),r.TWOSIDEDLIGHTING=!(this.backFaceCulling||!this._twoSidedLighting),r.MIRRORED=!!c._mirroredCameraPosition,r.SPECULARAA=l.getCaps().standardDerivatives&&this._enableSpecularAntiAliasing}if((r._areTexturesDirty||r._areMiscDirty)&&(r.ALPHATESTVALUE=`${this._alphaCutOff}${this._alphaCutOff%1==0?`.`:``}`,r.PREMULTIPLYALPHA=this.alphaMode===7||this.alphaMode===8,r.ALPHABLEND=this.needAlphaBlendingForMesh(t),r.TRANSPARENCY_MODE_BLENDS=this._transparencyMode==null||this._transparencyModeIsBlend),r._areTexturesDirty&&(r.TEXTURE_REPETITION_MODE=l.version>1||l.isWebGPU?this.textureRepetitionMode:0),r._areImageProcessingDirty&&this._imageProcessingConfiguration&&this._imageProcessingConfiguration.prepareDefines(r),r.FORCENORMALFORWARD=this._forceNormalForward,r.RADIANCEOCCLUSION=this._useRadianceOcclusion,r.HORIZONOCCLUSION=this._useHorizonOcclusion,(this.specularRoughnessAnisotropy>0||this.coatRoughnessAnisotropy>0)&&e._noiseTextures[c.uniqueId]&&j.ReflectionTextureEnabled?(r.ANISOTROPIC=!0,t.isVerticesDataPresent(S.TangentKind)||(r._needUVs=!0,r.MAINUV1=!0),this._useGltfStyleAnisotropy&&(r.USE_GLTF_STYLE_ANISOTROPY=!0),r.ANISOTROPIC_BASE=this.specularRoughnessAnisotropy>0,r.ANISOTROPIC_COAT=this.coatRoughnessAnisotropy>0):(r.ANISOTROPIC=!1,r.USE_GLTF_STYLE_ANISOTROPY=!1,r.ANISOTROPIC_BASE=!1,r.ANISOTROPIC_COAT=!1),r.THIN_FILM=this.thinFilmWeight>0,r.IRIDESCENCE=this.thinFilmWeight>0,r.DISPERSION=this.transmissionDispersionScale>0,r.SCATTERING=this.hasScattering,r.SSS_SAMPLE_COUNT=[8,16,32][this._sssQuality]??16,r.TRANSMISSION_SLAB=this.transmissionWeight>0,r.TRANSMISSION_SLAB_VOLUME=this.transmissionWeight>0&&this.transmissionDepth>0,r.SUBSURFACE_SLAB=this.subsurfaceWeight>0,!r.PREPASS&&(r.SUBSURFACE_SLAB||r.TRANSMISSION_SLAB_VOLUME)){let e=!1;if(!this.sssIrradianceTexture&&c.geometryBufferRenderer){let t=c.geometryBufferRenderer.getTextureIndex(_a.IRRADIANCE_TEXTURE_TYPE);this.sssIrradianceTexture=c.geometryBufferRenderer.getGBuffer().textures[t],e=!0}if(!this.sssDepthTexture&&c.geometryBufferRenderer){let t=c.geometryBufferRenderer.getTextureIndex(_a.SCREENSPACE_DEPTH_TEXTURE_TYPE);this.sssDepthTexture=c.geometryBufferRenderer.getGBuffer().textures[t],e=!0}this.sssIrradianceTexture&&this.sssDepthTexture&&(r.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING=!0,e&&(r.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER=!0))}r.FUZZ=this.fuzzWeight>0&&j.ReflectionTextureEnabled,r.GEOMETRY_THIN_WALLED=this.geometryThinWalled!=0,r.FUZZ?(t.isVerticesDataPresent(S.TangentKind)||(r._needUVs=!0,r.MAINUV1=!0),this._environmentFuzzBRDFTexture=de(this.getScene()),r.FUZZ_IBL_SAMPLES=this.fuzzSampleNumber):(this._environmentFuzzBRDFTexture=null,r.FUZZENVIRONMENTBRDF=!1,r.FUZZ_IBL_SAMPLES=0),r._areMiscDirty&&(hn(t,c,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(t),r,this._applyDecalMapAfterDetailMap,this._useVertexPulling,n,this._isVertexOutputInvariant),r.UNLIT=this._unlit||(this.pointsCloud||this.wireframe)&&!t.isVerticesDataPresent(S.NormalKind),r.DEBUGMODE=this._debugMode),he(c,l,this,r,!!a,o,s);let d=r.REFRACTED_BACKGROUND?gt(this._backgroundRefractionTexture,r.MULTIVIEW):null,f=ge(d);(r.REFRACTED_BACKGROUND_EYE_LAYERS!==!!d||r.REFRACTED_BACKGROUND_EYE_LAYERS_HIGHP!==f)&&(r.REFRACTED_BACKGROUND_EYE_LAYERS=!!d,r.REFRACTED_BACKGROUND_EYE_LAYERS_HIGHP=f,r.markAsUnprocessed()),this._eventInfo.defines=r,this._eventInfo.mesh=t,this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo),ae(t,r,!0,!0,!0,!0),this._callbackPluginEventPrepareDefines(this._eventInfo)}},t=new WeakMap,n=new WeakMap,r=new WeakMap,o=new WeakMap,s=new WeakMap,l=new WeakMap,u=new WeakMap,f=new WeakMap,D=new WeakMap,h=new WeakMap,E=new WeakMap,v=new WeakMap,y=new WeakMap,ne=new WeakMap,re=new WeakMap,oe=new WeakMap,b=new WeakMap,le=new WeakMap,ue=new WeakMap,pe=new WeakMap,me=new WeakMap,x=new WeakMap,_e=new WeakMap,et=new WeakMap,nt=new WeakMap,at=new WeakMap,ot=new WeakMap,lt=new WeakMap,ut=new WeakMap,dt=new WeakMap,mt=new WeakMap,ht=new WeakMap,_t=new WeakMap,en=new WeakMap,tn=new WeakMap,rn=new WeakMap,an=new WeakMap,sn=new WeakMap,U=new WeakMap,ln=new WeakMap,T=new WeakMap,fn=new WeakMap,pn=new WeakMap,X=new WeakMap,gn=new WeakMap,_n=new WeakMap,nr=new WeakMap,Z=new WeakMap,ir=new WeakMap,O=new WeakMap,ar=new WeakMap,or=new WeakMap,cr=new WeakMap,ur=new WeakMap,dr=new WeakMap,mr=new WeakMap,hr=new WeakMap,_r=new WeakMap,ei=new WeakMap,ti=new WeakMap,ni=new WeakMap,M=new WeakMap,ii=new WeakMap,oi=new WeakMap,si=new WeakMap,li=new WeakMap,di=new WeakMap,pi=new WeakMap,hi=new WeakMap,gi=new WeakMap,_i=new WeakMap,I=new WeakMap,ta=new WeakMap,na=new WeakMap,ra=new WeakMap,aa=new WeakMap,sa=new WeakMap,ca=new WeakMap,la=new WeakMap,ua=new WeakMap,da=new WeakMap,fa=new WeakMap,pa=new WeakMap,ma=new WeakMap,ga=new WeakMap,eo=new WeakMap,B=new WeakMap,no=new WeakMap,ro=new WeakMap,w=new WeakMap,W=new WeakMap,oo=new WeakMap,G=new WeakMap,K=new WeakMap,q=new WeakMap,J=new WeakMap,Y=new WeakMap,_=new WeakMap,p=new WeakMap,Q=new WeakMap,(()=>{let t=typeof Symbol==`function`&&Symbol.metadata?Object.create(so[Symbol.metadata]??null):void 0;co=[R(`_markAllSubMeshesAsTexturesDirty`)],fo=[R(`_markAllSubMeshesAsTexturesDirty`)],ho=[R(`_markAllSubMeshesAsTexturesDirty`)],es=[R(`_markAllSubMeshesAsTexturesDirty`)],rs=[R(`_markAllSubMeshesAsTexturesDirty`)],os=[R(`_markAllSubMeshesAsTexturesDirty`)],ls=[R(`_markAllSubMeshesAsTexturesDirty`)],fs=[R(`_markAllSubMeshesAsTexturesDirty`)],hs=[R(`_markAllSubMeshesAsTexturesDirty`)],ec=[R(`_markAllSubMeshesAsTexturesDirty`)],rc=[R(`_markAllSubMeshesAsTexturesDirty`)],oc=[R(`_markAllSubMeshesAsTexturesDirty`)],lc=[R(`_markAllSubMeshesAsTexturesDirty`)],fc=[R(`_markAllSubMeshesAsTexturesDirty`)],hc=[R(`_markAllSubMeshesAsTexturesDirty`)],el=[R(`_markAllSubMeshesAsTexturesDirty`)],rl=[R(`_markAllSubMeshesAsTexturesDirty`)],ol=[R(`_markAllSubMeshesAsTexturesDirty`)],ul=[R(`_markAllSubMeshesAsTexturesDirty`)],pl=[R(`_markAllSubMeshesAsTexturesDirty`)],gl=[R(`_markAllSubMeshesAsTexturesDirty`)],tu=[R(`_markAllSubMeshesAsTexturesDirty`)],au=[R(`_markAllSubMeshesAsTexturesDirty`)],cu=[R(`_markAllSubMeshesAsTexturesDirty`)],du=[R(`_markAllSubMeshesAsTexturesDirty`)],mu=[R(`_markAllSubMeshesAsTexturesDirty`)],_u=[R(`_markAllSubMeshesAsTexturesDirty`)],nd=[R(`_markAllSubMeshesAsTexturesDirty`)],ad=[R(`_markAllSubMeshesAsTexturesDirty`)],cd=[R(`_markAllSubMeshesAsTexturesDirty`)],dd=[R(`_markAllSubMeshesAsTexturesDirty`)],md=[R(`_markAllSubMeshesAsTexturesDirty`)],_d=[R(`_markAllSubMeshesAsTexturesDirty`)],nf=[R(`_markAllSubMeshesAsTexturesDirty`)],of=[R(`_markAllSubMeshesAsTexturesDirty`)],lf=[R(`_markAllSubMeshesAsTexturesDirty`)],ff=[R(`_markAllSubMeshesAsTexturesDirty`)],hf=[R(`_markAllSubMeshesAsTexturesDirty`)],ep=[R(`_markAllSubMeshesAsTexturesDirty`)],rp=[R(`_markAllSubMeshesAsTexturesDirty`)],op=[R(`_markAllSubMeshesAsTexturesDirty`)],lp=[R(`_markAllSubMeshesAsTexturesDirty`)],fp=[R(`_markAllSubMeshesAsTexturesDirty`)],hp=[R(`_markAllSubMeshesAsTexturesDirty`)],em=[R(`_markAllSubMeshesAsTexturesDirty`)],rm=[R(`_markAllSubMeshesAsTexturesDirty`)],om=[R(`_markAllSubMeshesAsTexturesDirty`)],lm=[R(`_markAllSubMeshesAsTexturesDirty`)],fm=[R(`_markAllSubMeshesAsTexturesDirty`)],hm=[R(`_markAllSubMeshesAsTexturesDirty`)],eh=[R(`_markAllSubMeshesAsTexturesDirty`)],rh=[R(`_markAllSubMeshesAsTexturesDirty`)],oh=[R(`_markAllSubMeshesAsTexturesDirty`)],lh=[R(`_markAllSubMeshesAsTexturesDirty`)],fh=[R(`_markAllSubMeshesAsTexturesDirty`)],hh=[R(`_markAllSubMeshesAsTexturesDirty`)],eg=[R(`_markAllSubMeshesAsTexturesDirty`)],rg=[R(`_markAllSubMeshesAsTexturesDirty`)],og=[R(`_markAllSubMeshesAsTexturesDirty`)],lg=[R(`_markAllSubMeshesAsTexturesDirty`)],fg=[R(`_markAllSubMeshesAsTexturesDirty`)],hg=[R(`_markAllSubMeshesAsTexturesDirty`)],e_=[R(`_markAllSubMeshesAsTexturesDirty`)],r_=[R(`_markAllSubMeshesAsTexturesDirty`)],o_=[R(`_markAllSubMeshesAsTexturesDirty`)],l_=[R(`_markAllSubMeshesAsTexturesDirty`)],f_=[R(`_markAllSubMeshesAsTexturesDirty`)],h_=[R(`_markAllSubMeshesAsTexturesDirty`)],e1=[R(`_markAllSubMeshesAsTexturesDirty`)],r1=[R(`_markAllSubMeshesAsTexturesDirty`)],o1=[R(`_markAllSubMeshesAsTexturesDirty`)],l1=[R(`_markAllSubMeshesAsTexturesDirty`)],f1=[R(`_markAllSubMeshesAsTexturesDirty`)],h1=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],e0=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],r0=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],o0=[L(),P(`_markAllSubMeshesAsTexturesAndMiscDirty`)],l0=[L(),P(`_markAllSubMeshesAsTexturesAndMiscDirty`)],f0=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],h0=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],ev=[L()],tv=[L()],nv=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],av=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],cv=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],dv=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],mv=[L(),P(`_markAllSubMeshesAsLightsDirty`)],_v=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],ny=[L(),P(`_markAllSubMeshesAsLightsDirty`)],ay=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],cy=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],dy=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],my=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],_y=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],n2=[P(`_markAllSubMeshesAsTexturesDirty`)],a2=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],c2=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],d2=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],m2=[L(),P(`_markAllSubMeshesAsTexturesDirty`)],_2=[L(),P(`_markAllSubMeshesAsMiscDirty`)],n4=[L(),P(`_markAllSubMeshesAsMiscDirty`)],a4=[P(`_markAllSubMeshesAsMiscDirty`)],c4=[L()],A(e,null,co,{kind:`accessor`,name:`baseWeight`,static:!1,private:!1,access:{has:e=>`baseWeight`in e,get:e=>e.baseWeight,set:(e,t)=>{e.baseWeight=t}},metadata:t},lo,uo),A(e,null,fo,{kind:`accessor`,name:`baseWeightTexture`,static:!1,private:!1,access:{has:e=>`baseWeightTexture`in e,get:e=>e.baseWeightTexture,set:(e,t)=>{e.baseWeightTexture=t}},metadata:t},po,mo),A(e,null,ho,{kind:`accessor`,name:`baseColor`,static:!1,private:!1,access:{has:e=>`baseColor`in e,get:e=>e.baseColor,set:(e,t)=>{e.baseColor=t}},metadata:t},go,_o),A(e,null,es,{kind:`accessor`,name:`baseColorTexture`,static:!1,private:!1,access:{has:e=>`baseColorTexture`in e,get:e=>e.baseColorTexture,set:(e,t)=>{e.baseColorTexture=t}},metadata:t},ts,ns),A(e,null,rs,{kind:`accessor`,name:`baseDiffuseRoughness`,static:!1,private:!1,access:{has:e=>`baseDiffuseRoughness`in e,get:e=>e.baseDiffuseRoughness,set:(e,t)=>{e.baseDiffuseRoughness=t}},metadata:t},is,as),A(e,null,os,{kind:`accessor`,name:`baseDiffuseRoughnessTexture`,static:!1,private:!1,access:{has:e=>`baseDiffuseRoughnessTexture`in e,get:e=>e.baseDiffuseRoughnessTexture,set:(e,t)=>{e.baseDiffuseRoughnessTexture=t}},metadata:t},ss,cs),A(e,null,ls,{kind:`accessor`,name:`baseMetalness`,static:!1,private:!1,access:{has:e=>`baseMetalness`in e,get:e=>e.baseMetalness,set:(e,t)=>{e.baseMetalness=t}},metadata:t},us,ds),A(e,null,fs,{kind:`accessor`,name:`baseMetalnessTexture`,static:!1,private:!1,access:{has:e=>`baseMetalnessTexture`in e,get:e=>e.baseMetalnessTexture,set:(e,t)=>{e.baseMetalnessTexture=t}},metadata:t},ps,ms),A(e,null,hs,{kind:`accessor`,name:`specularWeight`,static:!1,private:!1,access:{has:e=>`specularWeight`in e,get:e=>e.specularWeight,set:(e,t)=>{e.specularWeight=t}},metadata:t},gs,_s),A(e,null,ec,{kind:`accessor`,name:`specularColor`,static:!1,private:!1,access:{has:e=>`specularColor`in e,get:e=>e.specularColor,set:(e,t)=>{e.specularColor=t}},metadata:t},tc,nc),A(e,null,rc,{kind:`accessor`,name:`specularRoughness`,static:!1,private:!1,access:{has:e=>`specularRoughness`in e,get:e=>e.specularRoughness,set:(e,t)=>{e.specularRoughness=t}},metadata:t},ic,ac),A(e,null,oc,{kind:`accessor`,name:`specularRoughnessTexture`,static:!1,private:!1,access:{has:e=>`specularRoughnessTexture`in e,get:e=>e.specularRoughnessTexture,set:(e,t)=>{e.specularRoughnessTexture=t}},metadata:t},sc,cc),A(e,null,lc,{kind:`accessor`,name:`specularRoughnessAnisotropy`,static:!1,private:!1,access:{has:e=>`specularRoughnessAnisotropy`in e,get:e=>e.specularRoughnessAnisotropy,set:(e,t)=>{e.specularRoughnessAnisotropy=t}},metadata:t},uc,dc),A(e,null,fc,{kind:`accessor`,name:`specularRoughnessAnisotropyTexture`,static:!1,private:!1,access:{has:e=>`specularRoughnessAnisotropyTexture`in e,get:e=>e.specularRoughnessAnisotropyTexture,set:(e,t)=>{e.specularRoughnessAnisotropyTexture=t}},metadata:t},pc,mc),A(e,null,hc,{kind:`accessor`,name:`specularIor`,static:!1,private:!1,access:{has:e=>`specularIor`in e,get:e=>e.specularIor,set:(e,t)=>{e.specularIor=t}},metadata:t},gc,_c),A(e,null,el,{kind:`accessor`,name:`transmissionWeight`,static:!1,private:!1,access:{has:e=>`transmissionWeight`in e,get:e=>e.transmissionWeight,set:(e,t)=>{e.transmissionWeight=t}},metadata:t},tl,nl),A(e,null,rl,{kind:`accessor`,name:`transmissionWeightTexture`,static:!1,private:!1,access:{has:e=>`transmissionWeightTexture`in e,get:e=>e.transmissionWeightTexture,set:(e,t)=>{e.transmissionWeightTexture=t}},metadata:t},il,al),A(e,null,ol,{kind:`accessor`,name:`transmissionColor`,static:!1,private:!1,access:{has:e=>`transmissionColor`in e,get:e=>e.transmissionColor,set:(e,t)=>{e.transmissionColor=t}},metadata:t},sl,ll),A(e,null,ul,{kind:`accessor`,name:`transmissionColorTexture`,static:!1,private:!1,access:{has:e=>`transmissionColorTexture`in e,get:e=>e.transmissionColorTexture,set:(e,t)=>{e.transmissionColorTexture=t}},metadata:t},dl,fl),A(e,null,pl,{kind:`accessor`,name:`transmissionDepth`,static:!1,private:!1,access:{has:e=>`transmissionDepth`in e,get:e=>e.transmissionDepth,set:(e,t)=>{e.transmissionDepth=t}},metadata:t},ml,hl),A(e,null,gl,{kind:`accessor`,name:`transmissionDepthTexture`,static:!1,private:!1,access:{has:e=>`transmissionDepthTexture`in e,get:e=>e.transmissionDepthTexture,set:(e,t)=>{e.transmissionDepthTexture=t}},metadata:t},_l,eu),A(e,null,tu,{kind:`accessor`,name:`transmissionScatter`,static:!1,private:!1,access:{has:e=>`transmissionScatter`in e,get:e=>e.transmissionScatter,set:(e,t)=>{e.transmissionScatter=t}},metadata:t},nu,ru),A(e,null,au,{kind:`accessor`,name:`transmissionScatterTexture`,static:!1,private:!1,access:{has:e=>`transmissionScatterTexture`in e,get:e=>e.transmissionScatterTexture,set:(e,t)=>{e.transmissionScatterTexture=t}},metadata:t},ou,su),A(e,null,cu,{kind:`accessor`,name:`transmissionScatterAnisotropy`,static:!1,private:!1,access:{has:e=>`transmissionScatterAnisotropy`in e,get:e=>e.transmissionScatterAnisotropy,set:(e,t)=>{e.transmissionScatterAnisotropy=t}},metadata:t},lu,uu),A(e,null,du,{kind:`accessor`,name:`transmissionDispersionScale`,static:!1,private:!1,access:{has:e=>`transmissionDispersionScale`in e,get:e=>e.transmissionDispersionScale,set:(e,t)=>{e.transmissionDispersionScale=t}},metadata:t},fu,pu),A(e,null,mu,{kind:`accessor`,name:`transmissionDispersionScaleTexture`,static:!1,private:!1,access:{has:e=>`transmissionDispersionScaleTexture`in e,get:e=>e.transmissionDispersionScaleTexture,set:(e,t)=>{e.transmissionDispersionScaleTexture=t}},metadata:t},hu,gu),A(e,null,_u,{kind:`accessor`,name:`transmissionDispersionAbbeNumber`,static:!1,private:!1,access:{has:e=>`transmissionDispersionAbbeNumber`in e,get:e=>e.transmissionDispersionAbbeNumber,set:(e,t)=>{e.transmissionDispersionAbbeNumber=t}},metadata:t},ed,td),A(e,null,nd,{kind:`accessor`,name:`subsurfaceWeight`,static:!1,private:!1,access:{has:e=>`subsurfaceWeight`in e,get:e=>e.subsurfaceWeight,set:(e,t)=>{e.subsurfaceWeight=t}},metadata:t},rd,id),A(e,null,ad,{kind:`accessor`,name:`subsurfaceWeightTexture`,static:!1,private:!1,access:{has:e=>`subsurfaceWeightTexture`in e,get:e=>e.subsurfaceWeightTexture,set:(e,t)=>{e.subsurfaceWeightTexture=t}},metadata:t},od,sd),A(e,null,cd,{kind:`accessor`,name:`subsurfaceColor`,static:!1,private:!1,access:{has:e=>`subsurfaceColor`in e,get:e=>e.subsurfaceColor,set:(e,t)=>{e.subsurfaceColor=t}},metadata:t},ld,ud),A(e,null,dd,{kind:`accessor`,name:`subsurfaceColorTexture`,static:!1,private:!1,access:{has:e=>`subsurfaceColorTexture`in e,get:e=>e.subsurfaceColorTexture,set:(e,t)=>{e.subsurfaceColorTexture=t}},metadata:t},fd,pd),A(e,null,md,{kind:`accessor`,name:`subsurfaceRadius`,static:!1,private:!1,access:{has:e=>`subsurfaceRadius`in e,get:e=>e.subsurfaceRadius,set:(e,t)=>{e.subsurfaceRadius=t}},metadata:t},hd,gd),A(e,null,_d,{kind:`accessor`,name:`subsurfaceRadiusScale`,static:!1,private:!1,access:{has:e=>`subsurfaceRadiusScale`in e,get:e=>e.subsurfaceRadiusScale,set:(e,t)=>{e.subsurfaceRadiusScale=t}},metadata:t},ef,tf),A(e,null,nf,{kind:`accessor`,name:`subsurfaceRadiusScaleTexture`,static:!1,private:!1,access:{has:e=>`subsurfaceRadiusScaleTexture`in e,get:e=>e.subsurfaceRadiusScaleTexture,set:(e,t)=>{e.subsurfaceRadiusScaleTexture=t}},metadata:t},rf,af),A(e,null,of,{kind:`accessor`,name:`subsurfaceScatterAnisotropy`,static:!1,private:!1,access:{has:e=>`subsurfaceScatterAnisotropy`in e,get:e=>e.subsurfaceScatterAnisotropy,set:(e,t)=>{e.subsurfaceScatterAnisotropy=t}},metadata:t},sf,cf),A(e,null,lf,{kind:`accessor`,name:`coatWeight`,static:!1,private:!1,access:{has:e=>`coatWeight`in e,get:e=>e.coatWeight,set:(e,t)=>{e.coatWeight=t}},metadata:t},uf,df),A(e,null,ff,{kind:`accessor`,name:`coatWeightTexture`,static:!1,private:!1,access:{has:e=>`coatWeightTexture`in e,get:e=>e.coatWeightTexture,set:(e,t)=>{e.coatWeightTexture=t}},metadata:t},pf,mf),A(e,null,hf,{kind:`accessor`,name:`coatColor`,static:!1,private:!1,access:{has:e=>`coatColor`in e,get:e=>e.coatColor,set:(e,t)=>{e.coatColor=t}},metadata:t},gf,_f),A(e,null,ep,{kind:`accessor`,name:`coatColorTexture`,static:!1,private:!1,access:{has:e=>`coatColorTexture`in e,get:e=>e.coatColorTexture,set:(e,t)=>{e.coatColorTexture=t}},metadata:t},tp,np),A(e,null,rp,{kind:`accessor`,name:`coatRoughness`,static:!1,private:!1,access:{has:e=>`coatRoughness`in e,get:e=>e.coatRoughness,set:(e,t)=>{e.coatRoughness=t}},metadata:t},ip,ap),A(e,null,op,{kind:`accessor`,name:`coatRoughnessTexture`,static:!1,private:!1,access:{has:e=>`coatRoughnessTexture`in e,get:e=>e.coatRoughnessTexture,set:(e,t)=>{e.coatRoughnessTexture=t}},metadata:t},sp,cp),A(e,null,lp,{kind:`accessor`,name:`coatRoughnessAnisotropy`,static:!1,private:!1,access:{has:e=>`coatRoughnessAnisotropy`in e,get:e=>e.coatRoughnessAnisotropy,set:(e,t)=>{e.coatRoughnessAnisotropy=t}},metadata:t},up,dp),A(e,null,fp,{kind:`accessor`,name:`coatRoughnessAnisotropyTexture`,static:!1,private:!1,access:{has:e=>`coatRoughnessAnisotropyTexture`in e,get:e=>e.coatRoughnessAnisotropyTexture,set:(e,t)=>{e.coatRoughnessAnisotropyTexture=t}},metadata:t},pp,mp),A(e,null,hp,{kind:`accessor`,name:`coatIor`,static:!1,private:!1,access:{has:e=>`coatIor`in e,get:e=>e.coatIor,set:(e,t)=>{e.coatIor=t}},metadata:t},gp,_p),A(e,null,em,{kind:`accessor`,name:`coatDarkening`,static:!1,private:!1,access:{has:e=>`coatDarkening`in e,get:e=>e.coatDarkening,set:(e,t)=>{e.coatDarkening=t}},metadata:t},tm,nm),A(e,null,rm,{kind:`accessor`,name:`coatDarkeningTexture`,static:!1,private:!1,access:{has:e=>`coatDarkeningTexture`in e,get:e=>e.coatDarkeningTexture,set:(e,t)=>{e.coatDarkeningTexture=t}},metadata:t},im,am),A(e,null,om,{kind:`accessor`,name:`fuzzWeight`,static:!1,private:!1,access:{has:e=>`fuzzWeight`in e,get:e=>e.fuzzWeight,set:(e,t)=>{e.fuzzWeight=t}},metadata:t},sm,cm),A(e,null,lm,{kind:`accessor`,name:`fuzzWeightTexture`,static:!1,private:!1,access:{has:e=>`fuzzWeightTexture`in e,get:e=>e.fuzzWeightTexture,set:(e,t)=>{e.fuzzWeightTexture=t}},metadata:t},um,dm),A(e,null,fm,{kind:`accessor`,name:`fuzzColor`,static:!1,private:!1,access:{has:e=>`fuzzColor`in e,get:e=>e.fuzzColor,set:(e,t)=>{e.fuzzColor=t}},metadata:t},pm,mm),A(e,null,hm,{kind:`accessor`,name:`fuzzColorTexture`,static:!1,private:!1,access:{has:e=>`fuzzColorTexture`in e,get:e=>e.fuzzColorTexture,set:(e,t)=>{e.fuzzColorTexture=t}},metadata:t},gm,_m),A(e,null,eh,{kind:`accessor`,name:`fuzzRoughness`,static:!1,private:!1,access:{has:e=>`fuzzRoughness`in e,get:e=>e.fuzzRoughness,set:(e,t)=>{e.fuzzRoughness=t}},metadata:t},th,nh),A(e,null,rh,{kind:`accessor`,name:`fuzzRoughnessTexture`,static:!1,private:!1,access:{has:e=>`fuzzRoughnessTexture`in e,get:e=>e.fuzzRoughnessTexture,set:(e,t)=>{e.fuzzRoughnessTexture=t}},metadata:t},ih,ah),A(e,null,oh,{kind:`accessor`,name:`geometryThinWalled`,static:!1,private:!1,access:{has:e=>`geometryThinWalled`in e,get:e=>e.geometryThinWalled,set:(e,t)=>{e.geometryThinWalled=t}},metadata:t},sh,ch),A(e,null,lh,{kind:`accessor`,name:`geometryNormalTexture`,static:!1,private:!1,access:{has:e=>`geometryNormalTexture`in e,get:e=>e.geometryNormalTexture,set:(e,t)=>{e.geometryNormalTexture=t}},metadata:t},uh,dh),A(e,null,fh,{kind:`accessor`,name:`geometryTangent`,static:!1,private:!1,access:{has:e=>`geometryTangent`in e,get:e=>e.geometryTangent,set:(e,t)=>{e.geometryTangent=t}},metadata:t},ph,mh),A(e,null,hh,{kind:`accessor`,name:`geometryTangentTexture`,static:!1,private:!1,access:{has:e=>`geometryTangentTexture`in e,get:e=>e.geometryTangentTexture,set:(e,t)=>{e.geometryTangentTexture=t}},metadata:t},gh,_h),A(e,null,eg,{kind:`accessor`,name:`geometryCoatNormalTexture`,static:!1,private:!1,access:{has:e=>`geometryCoatNormalTexture`in e,get:e=>e.geometryCoatNormalTexture,set:(e,t)=>{e.geometryCoatNormalTexture=t}},metadata:t},tg,ng),A(e,null,rg,{kind:`accessor`,name:`geometryCoatTangent`,static:!1,private:!1,access:{has:e=>`geometryCoatTangent`in e,get:e=>e.geometryCoatTangent,set:(e,t)=>{e.geometryCoatTangent=t}},metadata:t},ig,ag),A(e,null,og,{kind:`accessor`,name:`geometryCoatTangentTexture`,static:!1,private:!1,access:{has:e=>`geometryCoatTangentTexture`in e,get:e=>e.geometryCoatTangentTexture,set:(e,t)=>{e.geometryCoatTangentTexture=t}},metadata:t},sg,cg),A(e,null,lg,{kind:`accessor`,name:`geometryOpacity`,static:!1,private:!1,access:{has:e=>`geometryOpacity`in e,get:e=>e.geometryOpacity,set:(e,t)=>{e.geometryOpacity=t}},metadata:t},ug,dg),A(e,null,fg,{kind:`accessor`,name:`geometryOpacityTexture`,static:!1,private:!1,access:{has:e=>`geometryOpacityTexture`in e,get:e=>e.geometryOpacityTexture,set:(e,t)=>{e.geometryOpacityTexture=t}},metadata:t},pg,mg),A(e,null,hg,{kind:`accessor`,name:`geometryThickness`,static:!1,private:!1,access:{has:e=>`geometryThickness`in e,get:e=>e.geometryThickness,set:(e,t)=>{e.geometryThickness=t}},metadata:t},gg,_g),A(e,null,e_,{kind:`accessor`,name:`geometryThicknessTexture`,static:!1,private:!1,access:{has:e=>`geometryThicknessTexture`in e,get:e=>e.geometryThicknessTexture,set:(e,t)=>{e.geometryThicknessTexture=t}},metadata:t},t_,n_),A(e,null,r_,{kind:`accessor`,name:`emissionLuminance`,static:!1,private:!1,access:{has:e=>`emissionLuminance`in e,get:e=>e.emissionLuminance,set:(e,t)=>{e.emissionLuminance=t}},metadata:t},i_,a_),A(e,null,o_,{kind:`accessor`,name:`emissionColor`,static:!1,private:!1,access:{has:e=>`emissionColor`in e,get:e=>e.emissionColor,set:(e,t)=>{e.emissionColor=t}},metadata:t},s_,c_),A(e,null,l_,{kind:`accessor`,name:`emissionColorTexture`,static:!1,private:!1,access:{has:e=>`emissionColorTexture`in e,get:e=>e.emissionColorTexture,set:(e,t)=>{e.emissionColorTexture=t}},metadata:t},u_,d_),A(e,null,f_,{kind:`accessor`,name:`thinFilmWeight`,static:!1,private:!1,access:{has:e=>`thinFilmWeight`in e,get:e=>e.thinFilmWeight,set:(e,t)=>{e.thinFilmWeight=t}},metadata:t},p_,m_),A(e,null,h_,{kind:`accessor`,name:`thinFilmWeightTexture`,static:!1,private:!1,access:{has:e=>`thinFilmWeightTexture`in e,get:e=>e.thinFilmWeightTexture,set:(e,t)=>{e.thinFilmWeightTexture=t}},metadata:t},g_,__),A(e,null,e1,{kind:`accessor`,name:`thinFilmThickness`,static:!1,private:!1,access:{has:e=>`thinFilmThickness`in e,get:e=>e.thinFilmThickness,set:(e,t)=>{e.thinFilmThickness=t}},metadata:t},t1,n1),A(e,null,r1,{kind:`accessor`,name:`thinFilmThicknessMin`,static:!1,private:!1,access:{has:e=>`thinFilmThicknessMin`in e,get:e=>e.thinFilmThicknessMin,set:(e,t)=>{e.thinFilmThicknessMin=t}},metadata:t},i1,a1),A(e,null,o1,{kind:`accessor`,name:`thinFilmThicknessTexture`,static:!1,private:!1,access:{has:e=>`thinFilmThicknessTexture`in e,get:e=>e.thinFilmThicknessTexture,set:(e,t)=>{e.thinFilmThicknessTexture=t}},metadata:t},s1,c1),A(e,null,l1,{kind:`accessor`,name:`thinFilmIor`,static:!1,private:!1,access:{has:e=>`thinFilmIor`in e,get:e=>e.thinFilmIor,set:(e,t)=>{e.thinFilmIor=t}},metadata:t},u1,d1),A(e,null,f1,{kind:`accessor`,name:`ambientOcclusionTexture`,static:!1,private:!1,access:{has:e=>`ambientOcclusionTexture`in e,get:e=>e.ambientOcclusionTexture,set:(e,t)=>{e.ambientOcclusionTexture=t}},metadata:t},p1,m1),A(e,null,h1,{kind:`accessor`,name:`directIntensity`,static:!1,private:!1,access:{has:e=>`directIntensity`in e,get:e=>e.directIntensity,set:(e,t)=>{e.directIntensity=t}},metadata:t},g1,_1),A(e,null,e0,{kind:`accessor`,name:`environmentIntensity`,static:!1,private:!1,access:{has:e=>`environmentIntensity`in e,get:e=>e.environmentIntensity,set:(e,t)=>{e.environmentIntensity=t}},metadata:t},t0,n0),A(e,null,r0,{kind:`accessor`,name:`useSpecularWeightFromTextureAlpha`,static:!1,private:!1,access:{has:e=>`useSpecularWeightFromTextureAlpha`in e,get:e=>e.useSpecularWeightFromTextureAlpha,set:(e,t)=>{e.useSpecularWeightFromTextureAlpha=t}},metadata:t},i0,a0),A(e,null,o0,{kind:`accessor`,name:`forceAlphaTest`,static:!1,private:!1,access:{has:e=>`forceAlphaTest`in e,get:e=>e.forceAlphaTest,set:(e,t)=>{e.forceAlphaTest=t}},metadata:t},s0,c0),A(e,null,l0,{kind:`accessor`,name:`alphaCutOff`,static:!1,private:!1,access:{has:e=>`alphaCutOff`in e,get:e=>e.alphaCutOff,set:(e,t)=>{e.alphaCutOff=t}},metadata:t},u0,d0),A(e,null,f0,{kind:`accessor`,name:`useAmbientOcclusionFromMetallicTextureRed`,static:!1,private:!1,access:{has:e=>`useAmbientOcclusionFromMetallicTextureRed`in e,get:e=>e.useAmbientOcclusionFromMetallicTextureRed,set:(e,t)=>{e.useAmbientOcclusionFromMetallicTextureRed=t}},metadata:t},p0,m0),A(e,null,h0,{kind:`accessor`,name:`useAmbientInGrayScale`,static:!1,private:!1,access:{has:e=>`useAmbientInGrayScale`in e,get:e=>e.useAmbientInGrayScale,set:(e,t)=>{e.useAmbientInGrayScale=t}},metadata:t},g0,_0),A(e,null,ev,{kind:`getter`,name:`usePhysicalLightFalloff`,static:!1,private:!1,access:{has:e=>`usePhysicalLightFalloff`in e,get:e=>e.usePhysicalLightFalloff},metadata:t},null,$),A(e,null,tv,{kind:`getter`,name:`useGLTFLightFalloff`,static:!1,private:!1,access:{has:e=>`useGLTFLightFalloff`in e,get:e=>e.useGLTFLightFalloff},metadata:t},null,$),A(e,null,nv,{kind:`accessor`,name:`useObjectSpaceNormalMap`,static:!1,private:!1,access:{has:e=>`useObjectSpaceNormalMap`in e,get:e=>e.useObjectSpaceNormalMap,set:(e,t)=>{e.useObjectSpaceNormalMap=t}},metadata:t},rv,iv),A(e,null,av,{kind:`accessor`,name:`useParallax`,static:!1,private:!1,access:{has:e=>`useParallax`in e,get:e=>e.useParallax,set:(e,t)=>{e.useParallax=t}},metadata:t},ov,sv),A(e,null,cv,{kind:`accessor`,name:`useParallaxOcclusion`,static:!1,private:!1,access:{has:e=>`useParallaxOcclusion`in e,get:e=>e.useParallaxOcclusion,set:(e,t)=>{e.useParallaxOcclusion=t}},metadata:t},lv,uv),A(e,null,dv,{kind:`accessor`,name:`parallaxScaleBias`,static:!1,private:!1,access:{has:e=>`parallaxScaleBias`in e,get:e=>e.parallaxScaleBias,set:(e,t)=>{e.parallaxScaleBias=t}},metadata:t},fv,pv),A(e,null,mv,{kind:`accessor`,name:`disableLighting`,static:!1,private:!1,access:{has:e=>`disableLighting`in e,get:e=>e.disableLighting,set:(e,t)=>{e.disableLighting=t}},metadata:t},hv,gv),A(e,null,_v,{kind:`accessor`,name:`forceIrradianceInFragment`,static:!1,private:!1,access:{has:e=>`forceIrradianceInFragment`in e,get:e=>e.forceIrradianceInFragment,set:(e,t)=>{e.forceIrradianceInFragment=t}},metadata:t},ey,ty),A(e,null,ny,{kind:`accessor`,name:`maxSimultaneousLights`,static:!1,private:!1,access:{has:e=>`maxSimultaneousLights`in e,get:e=>e.maxSimultaneousLights,set:(e,t)=>{e.maxSimultaneousLights=t}},metadata:t},ry,iy),A(e,null,ay,{kind:`accessor`,name:`invertNormalMapX`,static:!1,private:!1,access:{has:e=>`invertNormalMapX`in e,get:e=>e.invertNormalMapX,set:(e,t)=>{e.invertNormalMapX=t}},metadata:t},oy,sy),A(e,null,cy,{kind:`accessor`,name:`invertNormalMapY`,static:!1,private:!1,access:{has:e=>`invertNormalMapY`in e,get:e=>e.invertNormalMapY,set:(e,t)=>{e.invertNormalMapY=t}},metadata:t},ly,uy),A(e,null,dy,{kind:`accessor`,name:`twoSidedLighting`,static:!1,private:!1,access:{has:e=>`twoSidedLighting`in e,get:e=>e.twoSidedLighting,set:(e,t)=>{e.twoSidedLighting=t}},metadata:t},fy,py),A(e,null,my,{kind:`accessor`,name:`useAlphaFresnel`,static:!1,private:!1,access:{has:e=>`useAlphaFresnel`in e,get:e=>e.useAlphaFresnel,set:(e,t)=>{e.useAlphaFresnel=t}},metadata:t},hy,gy),A(e,null,_y,{kind:`accessor`,name:`useLinearAlphaFresnel`,static:!1,private:!1,access:{has:e=>`useLinearAlphaFresnel`in e,get:e=>e.useLinearAlphaFresnel,set:(e,t)=>{e.useLinearAlphaFresnel=t}},metadata:t},e2,t2),A(e,null,n2,{kind:`accessor`,name:`environmentBRDFTexture`,static:!1,private:!1,access:{has:e=>`environmentBRDFTexture`in e,get:e=>e.environmentBRDFTexture,set:(e,t)=>{e.environmentBRDFTexture=t}},metadata:t},r2,i2),A(e,null,a2,{kind:`accessor`,name:`forceNormalForward`,static:!1,private:!1,access:{has:e=>`forceNormalForward`in e,get:e=>e.forceNormalForward,set:(e,t)=>{e.forceNormalForward=t}},metadata:t},o2,s2),A(e,null,c2,{kind:`accessor`,name:`enableSpecularAntiAliasing`,static:!1,private:!1,access:{has:e=>`enableSpecularAntiAliasing`in e,get:e=>e.enableSpecularAntiAliasing,set:(e,t)=>{e.enableSpecularAntiAliasing=t}},metadata:t},l2,u2),A(e,null,d2,{kind:`accessor`,name:`useHorizonOcclusion`,static:!1,private:!1,access:{has:e=>`useHorizonOcclusion`in e,get:e=>e.useHorizonOcclusion,set:(e,t)=>{e.useHorizonOcclusion=t}},metadata:t},f2,p2),A(e,null,m2,{kind:`accessor`,name:`useRadianceOcclusion`,static:!1,private:!1,access:{has:e=>`useRadianceOcclusion`in e,get:e=>e.useRadianceOcclusion,set:(e,t)=>{e.useRadianceOcclusion=t}},metadata:t},h2,g2),A(e,null,_2,{kind:`accessor`,name:`unlit`,static:!1,private:!1,access:{has:e=>`unlit`in e,get:e=>e.unlit,set:(e,t)=>{e.unlit=t}},metadata:t},e4,t4),A(e,null,n4,{kind:`accessor`,name:`applyDecalMapAfterDetailMap`,static:!1,private:!1,access:{has:e=>`applyDecalMapAfterDetailMap`in e,get:e=>e.applyDecalMapAfterDetailMap,set:(e,t)=>{e.applyDecalMapAfterDetailMap=t}},metadata:t},r4,i4),A(e,null,a4,{kind:`accessor`,name:`debugMode`,static:!1,private:!1,access:{has:e=>`debugMode`in e,get:e=>e.debugMode,set:(e,t)=>{e.debugMode=t}},metadata:t},o4,s4),A(e,null,c4,{kind:`getter`,name:`transparencyMode`,static:!1,private:!1,access:{has:e=>`transparencyMode`in e,get:e=>e.transparencyMode},metadata:t},null,$),t&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:t})})(),e.SSS_QUALITY_LOW=0,e.SSS_QUALITY_MEDIUM=1,e.SSS_QUALITY_HIGH=2,e._noiseTextures={},e.ForceGLSL=!1,e._ShaderLoader=new un(()=>[mn(()=>Promise.resolve().then(()=>iu),void 0,import.meta.url),mn(()=>Promise.resolve().then(()=>cl),void 0,import.meta.url)],()=>[mn(()=>import(`./webgpu-CV2Nj17z.js`).then(e=>e.p),[],import.meta.url),mn(()=>import(`./webgpu-CV2Nj17z.js`).then(e=>e.m),[],import.meta.url)]),e})(),W=!1;function oo(){W||(W=!0,ar(),h(`BABYLON.OpenPBRMaterial`,w))}var G=`openpbrFragmentDeclaration`,K=`uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissionDepth;uniform vec3 vTransmissionScatter;uniform float vTransmissionScatterAnisotropy;uniform float vTransmissionDispersionScale;uniform float vTransmissionDispersionAbbeNumber;uniform float vSubsurfaceWeight;uniform vec3 vSubsurfaceColor;uniform float vSubsurfaceRadius;uniform vec3 vSubsurfaceRadiusScale;uniform float vSubsurfaceScatterAnisotropy;uniform float vCoatWeight;uniform vec3 vCoatColor;uniform float vCoatRoughness;uniform float vCoatRoughnessAnisotropy;uniform float vCoatIor;uniform float vCoatDarkening;uniform float vFuzzWeight;uniform vec3 vFuzzColor;uniform float vFuzzRoughness;uniform vec2 vGeometryCoatTangent;uniform float vGeometryThickness;uniform vec3 vEmissionColor;uniform float vThinFilmWeight;uniform vec2 vThinFilmThickness;uniform float vThinFilmIor;uniform float vGeometryThinWalled;uniform vec4 vLightingIntensity;uniform float visibility;uniform vec2 renderTargetSize;
#ifdef BASE_COLOR
uniform vec2 vBaseColorInfos;
#endif
#ifdef BASE_WEIGHT
uniform vec2 vBaseWeightInfos;
#endif
#ifdef BASE_METALNESS
uniform vec2 vBaseMetalnessInfos;
#endif
#ifdef BASE_DIFFUSE_ROUGHNESS
uniform vec2 vBaseDiffuseRoughnessInfos;
#endif
#ifdef SPECULAR_WEIGHT
uniform vec2 vSpecularWeightInfos;
#endif
#ifdef SPECULAR_COLOR
uniform vec2 vSpecularColorInfos;
#endif
#ifdef SPECULAR_ROUGHNESS
uniform vec2 vSpecularRoughnessInfos;
#endif
#ifdef SPECULAR_ROUGHNESS_ANISOTROPY
uniform vec2 vSpecularRoughnessAnisotropyInfos;
#endif
#ifdef SPECULAR_IOR
uniform vec2 vSpecularIorInfos;
#endif
#ifdef AMBIENT_OCCLUSION
uniform vec2 vAmbientOcclusionInfos;
#endif
#ifdef GEOMETRY_NORMAL
uniform vec2 vGeometryNormalInfos;
#endif
#ifdef GEOMETRY_TANGENT
uniform vec2 vGeometryTangentInfos;
#endif
#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL)
uniform vec2 vTangentSpaceParams;
#endif
#ifdef GEOMETRY_COAT_NORMAL
uniform vec2 vGeometryCoatNormalInfos;
#endif
#ifdef GEOMETRY_OPACITY
uniform vec2 vGeometryOpacityInfos;
#endif
#ifdef GEOMETRY_THICKNESS
uniform vec2 vGeometryThicknessInfos;
#endif
#ifdef EMISSION_COLOR
uniform vec2 vEmissionColorInfos;
#endif
#ifdef TRANSMISSION_WEIGHT
uniform vec2 vTransmissionWeightInfos;
#endif
#ifdef TRANSMISSION_COLOR
uniform vec2 vTransmissionColorInfos;
#endif
#ifdef TRANSMISSION_DEPTH
uniform vec2 vTransmissionDepthInfos;
#endif
#ifdef TRANSMISSION_SCATTER
uniform vec2 vTransmissionScatterInfos;
#endif
#ifdef TRANSMISSION_DISPERSION_SCALE
uniform vec2 vTransmissionDispersionScaleInfos;
#endif
#ifdef SUBSURFACE_WEIGHT
uniform vec2 vSubsurfaceWeightInfos;
#endif
#ifdef SUBSURFACE_COLOR
uniform vec2 vSubsurfaceColorInfos;
#endif
#ifdef SUBSURFACE_RADIUS_SCALE
uniform vec2 vSubsurfaceRadiusScaleInfos;
#endif
#ifdef COAT_WEIGHT
uniform vec2 vCoatWeightInfos;
#endif
#ifdef COAT_COLOR
uniform vec2 vCoatColorInfos;
#endif
#ifdef COAT_ROUGHNESS
uniform vec2 vCoatRoughnessInfos;
#endif
#ifdef COAT_ROUGHNESS_ANISOTROPY
uniform vec2 vCoatRoughnessAnisotropyInfos;
#endif
#ifdef COAT_IOR
uniform vec2 vCoatIorInfos;
#endif
#ifdef COAT_DARKENING
uniform vec2 vCoatDarkeningInfos;
#endif
#ifdef FUZZ_WEIGHT
uniform vec2 vFuzzWeightInfos;
#endif
#ifdef FUZZ_COLOR
uniform vec2 vFuzzColorInfos;
#endif
#ifdef FUZZ_ROUGHNESS
uniform vec2 vFuzzRoughnessInfos;
#endif
#ifdef GEOMETRY_COAT_TANGENT
uniform vec2 vGeometryCoatTangentInfos;
#endif
#ifdef THIN_FILM_WEIGHT
uniform vec2 vThinFilmWeightInfos;
#endif
#ifdef THIN_FILM_THICKNESS
uniform vec2 vThinFilmThicknessInfos;
#endif
#include<sceneFragmentDeclaration>
#ifdef REFLECTION
uniform vec2 vReflectionInfos;
#ifdef REALTIME_FILTERING
uniform vec2 vReflectionFilteringInfo;
#endif
uniform mat4 reflectionMatrix;uniform vec3 vReflectionMicrosurfaceInfos;
#if defined(USEIRRADIANCEMAP) && defined(USE_IRRADIANCE_DOMINANT_DIRECTION)
uniform vec3 vReflectionDominantDirection;
#endif
#if defined(USE_LOCAL_REFLECTIONMAP_CUBIC) && defined(REFLECTIONMAP_CUBIC)
uniform vec3 vReflectionPosition;uniform vec3 vReflectionSize;
#endif
#endif
#ifdef PREPASS
#ifdef SS_SCATTERING
uniform float scatteringDiffusionProfile;
#endif
#endif
#if DEBUGMODE>0
uniform vec2 vDebugMode;
#endif
#ifdef DETAIL
uniform vec4 vDetailInfos;
#endif
#include<decalFragmentDeclaration>
#ifdef USESPHERICALFROMREFLECTIONMAP
#ifdef SPHERICAL_HARMONICS
uniform vec3 vSphericalL00;uniform vec3 vSphericalL1_1;uniform vec3 vSphericalL10;uniform vec3 vSphericalL11;uniform vec3 vSphericalL2_2;uniform vec3 vSphericalL2_1;uniform vec3 vSphericalL20;uniform vec3 vSphericalL21;uniform vec3 vSphericalL22;
#else
uniform vec3 vSphericalX;uniform vec3 vSphericalY;uniform vec3 vSphericalZ;uniform vec3 vSphericalXX_ZZ;uniform vec3 vSphericalYY_ZZ;uniform vec3 vSphericalZZ;uniform vec3 vSphericalXY;uniform vec3 vSphericalYZ;uniform vec3 vSphericalZX;
#endif
#endif
#ifdef REFRACTED_BACKGROUND
uniform mat4 backgroundRefractionMatrix;uniform vec3 vBackgroundRefractionInfos;
#endif
#if TEXTURE_REPETITION_MODE>0
uniform vec4 vTextureRepetitionHexTilingParams;
#endif
#define ADDITIONAL_FRAGMENT_DECLARATION
`;O.IncludesShadersStore[G]||(O.IncludesShadersStore[G]=K);var q={name:G,shader:K},J=`openpbrUboDeclaration`,Y=`layout(std140,column_major) uniform;uniform Material {vec2 vTangentSpaceParams;vec4 vLightingIntensity;float pointSize;vec2 vDebugMode;vec2 renderTargetSize;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;mat4 backgroundRefractionMatrix;vec3 vBackgroundRefractionInfos;vec2 vReflectionInfos;mat4 reflectionMatrix;vec3 vReflectionMicrosurfaceInfos;vec3 vReflectionPosition;vec3 vReflectionSize;vec2 vReflectionFilteringInfo;vec3 vReflectionDominantDirection;vec3 vReflectionColor;vec3 vSphericalL00;vec3 vSphericalL1_1;vec3 vSphericalL10;vec3 vSphericalL11;vec3 vSphericalL2_2;vec3 vSphericalL2_1;vec3 vSphericalL20;vec3 vSphericalL21;vec3 vSphericalL22;vec3 vSphericalX;vec3 vSphericalY;vec3 vSphericalZ;vec3 vSphericalXX_ZZ;vec3 vSphericalYY_ZZ;vec3 vSphericalZZ;vec3 vSphericalXY;vec3 vSphericalYZ;vec3 vSphericalZX;float vBaseWeight;vec4 vBaseColor;float vBaseDiffuseRoughness;vec4 vReflectanceInfo;vec4 vSpecularColor;vec3 vSpecularAnisotropy;float vTransmissionWeight;vec3 vTransmissionColor;float vTransmissionDepth;vec3 vTransmissionScatter;float vTransmissionScatterAnisotropy;float vTransmissionDispersionScale;float vTransmissionDispersionAbbeNumber;float vSubsurfaceWeight;vec3 vSubsurfaceColor;float vSubsurfaceRadius;vec3 vSubsurfaceRadiusScale;float vSubsurfaceScatterAnisotropy;float vCoatWeight;vec3 vCoatColor;float vCoatRoughness;float vCoatRoughnessAnisotropy;float vCoatIor;float vCoatDarkening;float vFuzzWeight;vec3 vFuzzColor;float vFuzzRoughness;float vGeometryThinWalled;vec2 vGeometryCoatTangent;float vGeometryThickness;vec3 vEmissionColor;float vThinFilmWeight;vec2 vThinFilmThickness;float vThinFilmIor;vec2 vBaseWeightInfos;mat4 baseWeightMatrix;vec2 vBaseColorInfos;mat4 baseColorMatrix;vec2 vBaseDiffuseRoughnessInfos;mat4 baseDiffuseRoughnessMatrix;vec2 vBaseMetalnessInfos;mat4 baseMetalnessMatrix;vec2 vSpecularWeightInfos;mat4 specularWeightMatrix;vec2 vSpecularColorInfos;mat4 specularColorMatrix;vec2 vSpecularRoughnessInfos;mat4 specularRoughnessMatrix;vec2 vSpecularRoughnessAnisotropyInfos;mat4 specularRoughnessAnisotropyMatrix;vec2 vTransmissionWeightInfos;mat4 transmissionWeightMatrix;vec2 vTransmissionColorInfos;mat4 transmissionColorMatrix;vec2 vTransmissionDepthInfos;mat4 transmissionDepthMatrix;vec2 vTransmissionScatterInfos;mat4 transmissionScatterMatrix;vec2 vTransmissionDispersionScaleInfos;mat4 transmissionDispersionScaleMatrix;vec2 vSubsurfaceWeightInfos;mat4 subsurfaceWeightMatrix;vec2 vSubsurfaceColorInfos;mat4 subsurfaceColorMatrix;vec2 vSubsurfaceRadiusScaleInfos;mat4 subsurfaceRadiusScaleMatrix;vec2 vCoatWeightInfos;mat4 coatWeightMatrix;vec2 vCoatColorInfos;mat4 coatColorMatrix;vec2 vCoatRoughnessInfos;mat4 coatRoughnessMatrix;vec2 vCoatRoughnessAnisotropyInfos;mat4 coatRoughnessAnisotropyMatrix;vec2 vCoatDarkeningInfos;mat4 coatDarkeningMatrix;vec2 vFuzzWeightInfos;mat4 fuzzWeightMatrix;vec2 vFuzzColorInfos;mat4 fuzzColorMatrix;vec2 vFuzzRoughnessInfos;mat4 fuzzRoughnessMatrix;vec2 vGeometryNormalInfos;mat4 geometryNormalMatrix;vec2 vGeometryTangentInfos;mat4 geometryTangentMatrix;vec2 vGeometryCoatNormalInfos;mat4 geometryCoatNormalMatrix;vec2 vGeometryCoatTangentInfos;mat4 geometryCoatTangentMatrix;vec2 vGeometryOpacityInfos;mat4 geometryOpacityMatrix;vec2 vGeometryThicknessInfos;mat4 geometryThicknessMatrix;vec2 vEmissionColorInfos;mat4 emissionColorMatrix;vec2 vThinFilmWeightInfos;mat4 thinFilmWeightMatrix;vec2 vThinFilmThicknessInfos;mat4 thinFilmThicknessMatrix;vec2 vAmbientOcclusionInfos;mat4 ambientOcclusionMatrix;
#define ADDITIONAL_UBO_DECLARATION
};
#include<sceneUboDeclaration>
#include<meshUboDeclaration>
`;O.IncludesShadersStore[J]||(O.IncludesShadersStore[J]=Y);var _={name:J,shader:Y},p=`openpbrFragmentSamplersDeclaration`,Q=`#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)
#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)
#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_DIFFUSE_ROUGHNESS,_VARYINGNAME_,BaseDiffuseRoughness,_SAMPLERNAME_,baseDiffuseRoughness)
#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_METALNESS,_VARYINGNAME_,BaseMetalness,_SAMPLERNAME_,baseMetalness)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SPECULAR_WEIGHT,_VARYINGNAME_,SpecularWeight,_SAMPLERNAME_,specularWeight)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SPECULAR_COLOR,_VARYINGNAME_,SpecularColor,_SAMPLERNAME_,specularColor)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SPECULAR_ROUGHNESS,_VARYINGNAME_,SpecularRoughness,_SAMPLERNAME_,specularRoughness)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SPECULAR_ROUGHNESS_ANISOTROPY,_VARYINGNAME_,SpecularRoughnessAnisotropy,_SAMPLERNAME_,specularRoughnessAnisotropy)
#include<samplerFragmentDeclaration>(_DEFINENAME_,TRANSMISSION_WEIGHT,_VARYINGNAME_,TransmissionWeight,_SAMPLERNAME_,transmissionWeight)
#include<samplerFragmentDeclaration>(_DEFINENAME_,TRANSMISSION_COLOR,_VARYINGNAME_,TransmissionColor,_SAMPLERNAME_,transmissionColor)
#include<samplerFragmentDeclaration>(_DEFINENAME_,TRANSMISSION_DEPTH,_VARYINGNAME_,TransmissionDepth,_SAMPLERNAME_,transmissionDepth)
#include<samplerFragmentDeclaration>(_DEFINENAME_,TRANSMISSION_SCATTER,_VARYINGNAME_,TransmissionScatter,_SAMPLERNAME_,transmissionScatter)
#include<samplerFragmentDeclaration>(_DEFINENAME_,TRANSMISSION_DISPERSION_SCALE,_VARYINGNAME_,TransmissionDispersionScale,_SAMPLERNAME_,transmissionDispersionScale)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SUBSURFACE_WEIGHT,_VARYINGNAME_,SubsurfaceWeight,_SAMPLERNAME_,subsurfaceWeight)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SUBSURFACE_COLOR,_VARYINGNAME_,SubsurfaceColor,_SAMPLERNAME_,subsurfaceColor)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SUBSURFACE_RADIUS_SCALE,_VARYINGNAME_,SubsurfaceRadiusScale,_SAMPLERNAME_,subsurfaceRadiusScale)
#include<samplerFragmentDeclaration>(_DEFINENAME_,COAT_WEIGHT,_VARYINGNAME_,CoatWeight,_SAMPLERNAME_,coatWeight)
#include<samplerFragmentDeclaration>(_DEFINENAME_,COAT_COLOR,_VARYINGNAME_,CoatColor,_SAMPLERNAME_,coatColor)
#include<samplerFragmentDeclaration>(_DEFINENAME_,COAT_ROUGHNESS,_VARYINGNAME_,CoatRoughness,_SAMPLERNAME_,coatRoughness)
#include<samplerFragmentDeclaration>(_DEFINENAME_,COAT_ROUGHNESS_ANISOTROPY,_VARYINGNAME_,CoatRoughnessAnisotropy,_SAMPLERNAME_,coatRoughnessAnisotropy)
#include<samplerFragmentDeclaration>(_DEFINENAME_,COAT_DARKENING,_VARYINGNAME_,CoatDarkening,_SAMPLERNAME_,coatDarkening)
#include<samplerFragmentDeclaration>(_DEFINENAME_,FUZZ_WEIGHT,_VARYINGNAME_,FuzzWeight,_SAMPLERNAME_,fuzzWeight)
#include<samplerFragmentDeclaration>(_DEFINENAME_,FUZZ_COLOR,_VARYINGNAME_,FuzzColor,_SAMPLERNAME_,fuzzColor)
#include<samplerFragmentDeclaration>(_DEFINENAME_,FUZZ_ROUGHNESS,_VARYINGNAME_,FuzzRoughness,_SAMPLERNAME_,fuzzRoughness)
#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_OPACITY,_VARYINGNAME_,GeometryOpacity,_SAMPLERNAME_,geometryOpacity)
#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_TANGENT,_VARYINGNAME_,GeometryTangent,_SAMPLERNAME_,geometryTangent)
#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_COAT_TANGENT,_VARYINGNAME_,GeometryCoatTangent,_SAMPLERNAME_,geometryCoatTangent)
#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_THICKNESS,_VARYINGNAME_,GeometryThickness,_SAMPLERNAME_,geometryThickness)
#include<samplerFragmentDeclaration>(_DEFINENAME_,EMISSION_COLOR,_VARYINGNAME_,EmissionColor,_SAMPLERNAME_,emissionColor)
#include<samplerFragmentDeclaration>(_DEFINENAME_,THIN_FILM_WEIGHT,_VARYINGNAME_,ThinFilmWeight,_SAMPLERNAME_,thinFilmWeight)
#include<samplerFragmentDeclaration>(_DEFINENAME_,THIN_FILM_THICKNESS,_VARYINGNAME_,ThinFilmThickness,_SAMPLERNAME_,thinFilmThickness)
#include<samplerFragmentDeclaration>(_DEFINENAME_,AMBIENT_OCCLUSION,_VARYINGNAME_,AmbientOcclusion,_SAMPLERNAME_,ambientOcclusion)
#include<samplerFragmentDeclaration>(_DEFINENAME_,DECAL,_VARYINGNAME_,Decal,_SAMPLERNAME_,decal)
#include<pbrFragmentReflectionDeclaration>
#ifdef ENVIRONMENTBRDF
uniform sampler2D environmentBrdfSampler;
#endif
#ifdef FUZZENVIRONMENTBRDF
uniform sampler2D environmentFuzzBrdfSampler;
#endif
#ifdef REFRACTED_BACKGROUND
#if defined(MULTIVIEW) && defined(REFRACTED_BACKGROUND_EYE_LAYERS)
#ifdef REFRACTED_BACKGROUND_EYE_LAYERS_HIGHP
uniform highp sampler2DArray backgroundRefractionSampler;
#else
uniform mediump sampler2DArray backgroundRefractionSampler;
#endif
#define sampleBackgroundRefraction(c,l) textureLod(backgroundRefractionSampler,vec3(c,vEyeLayer),l)
#define backgroundRefractionUVW(p) eyeLayerProjectionCoords(p)
#else
uniform sampler2D backgroundRefractionSampler;
#define sampleBackgroundRefraction(c,l) texture2DLodEXT(backgroundRefractionSampler,c,l)
#define backgroundRefractionUVW(p) vec3(backgroundRefractionMatrix*(view*vec4(p,1.0)))
#endif
#endif
#ifdef USE_IRRADIANCE_TEXTURE_FOR_SCATTERING
uniform sampler2D sceneIrradianceSampler;uniform sampler2D sceneDepthSampler;
#endif
#if defined(ANISOTROPIC) || defined(FUZZ) || defined(REFRACTED_BACKGROUND) || defined(USE_IRRADIANCE_TEXTURE_FOR_SCATTERING)
uniform sampler2D blueNoiseSampler;
#endif
#ifdef IBL_CDF_FILTERING
uniform sampler2D icdfSampler;
#endif
`;O.IncludesShadersStore[p]||(O.IncludesShadersStore[p]=Q);var so={name:p,shader:Q},$=`openpbrNormalMapFragmentMainFunctions`,co=`#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ) || defined(DETAIL)
#if defined(TANGENT) && defined(NORMAL) 
varying mat3 vTBN;
#endif
#ifdef OBJECTSPACE_NORMALMAP
uniform mat4 normalMatrix;
#if defined(WEBGL2) || defined(WEBGPU)
mat4 toNormalMatrix(mat4 wMatrix)
{mat4 ret=inverse(wMatrix);ret=transpose(ret);ret[0][3]=0.;ret[1][3]=0.;ret[2][3]=0.;ret[3]=vec4(0.,0.,0.,1.);return ret;}
#else
mat4 toNormalMatrix(mat4 m)
{float
a00=m[0][0],a01=m[0][1],a02=m[0][2],a03=m[0][3],
a10=m[1][0],a11=m[1][1],a12=m[1][2],a13=m[1][3],
a20=m[2][0],a21=m[2][1],a22=m[2][2],a23=m[2][3],
a30=m[3][0],a31=m[3][1],a32=m[3][2],a33=m[3][3],
b00=a00*a11-a01*a10,
b01=a00*a12-a02*a10,
b02=a00*a13-a03*a10,
b03=a01*a12-a02*a11,
b04=a01*a13-a03*a11,
b05=a02*a13-a03*a12,
b06=a20*a31-a21*a30,
b07=a20*a32-a22*a30,
b08=a20*a33-a23*a30,
b09=a21*a32-a22*a31,
b10=a21*a33-a23*a31,
b11=a22*a33-a23*a32,
det=b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06;mat4 mi=mat4(
a11*b11-a12*b10+a13*b09,
a02*b10-a01*b11-a03*b09,
a31*b05-a32*b04+a33*b03,
a22*b04-a21*b05-a23*b03,
a12*b08-a10*b11-a13*b07,
a00*b11-a02*b08+a03*b07,
a32*b02-a30*b05-a33*b01,
a20*b05-a22*b02+a23*b01,
a10*b10-a11*b08+a13*b06,
a01*b08-a00*b10-a03*b06,
a30*b04-a31*b02+a33*b00,
a21*b02-a20*b04-a23*b00,
a11*b07-a10*b09-a12*b06,
a00*b09-a01*b07+a02*b06,
a31*b01-a30*b03-a32*b00,
a20*b03-a21*b01+a22*b00)/det;return mat4(mi[0][0],mi[1][0],mi[2][0],mi[3][0],
mi[0][1],mi[1][1],mi[2][1],mi[3][1],
mi[0][2],mi[1][2],mi[2][2],mi[3][2],
mi[0][3],mi[1][3],mi[2][3],mi[3][3]);}
#endif
#endif
vec3 perturbNormalBase(mat3 cotangentFrame,vec3 normal,float scale)
{
#ifdef NORMALXYSCALE
normal=normalize(normal*vec3(scale,scale,1.0));
#endif
return normalize(cotangentFrame*normal);}
vec3 perturbNormal(mat3 cotangentFrame,vec3 textureSample,float scale)
{return perturbNormalBase(cotangentFrame,textureSample*2.0-1.0,scale);}
mat3 cotangent_frame(vec3 normal,vec3 p,vec2 uv,vec2 tangentSpaceParams)
{vec3 dp1=dFdx(p);vec3 dp2=dFdy(p);vec2 duv1=dFdx(uv);vec2 duv2=dFdy(uv);vec3 dp2perp=cross(dp2,normal);vec3 dp1perp=cross(normal,dp1);vec3 tangent=dp2perp*duv1.x+dp1perp*duv2.x;vec3 bitangent=dp2perp*duv1.y+dp1perp*duv2.y;tangent*=tangentSpaceParams.x;bitangent*=tangentSpaceParams.y;float det=max(dot(tangent,tangent),dot(bitangent,bitangent));float invmax=det==0.0 ? 0.0 : inversesqrt(det);return mat3(tangent*invmax,bitangent*invmax,normal);}
#endif
`;O.IncludesShadersStore[$]||(O.IncludesShadersStore[$]=co);var lo={name:$,shader:co},uo=`openpbrNormalMapFragmentFunctions`,fo=`#if defined(GEOMETRY_NORMAL)
#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_NORMAL,_VARYINGNAME_,GeometryNormal,_SAMPLERNAME_,geometryNormal)
#endif
#if defined(GEOMETRY_COAT_NORMAL)
#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_COAT_NORMAL,_VARYINGNAME_,GeometryCoatNormal,_SAMPLERNAME_,geometryCoatNormal)
#endif
#if defined(DETAIL)
#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)
#endif
#if defined(GEOMETRY_NORMAL) && defined(PARALLAX)
const float minSamples=4.;const float maxSamples=15.;const int iMaxSamples=15;vec2 parallaxOcclusion(vec3 vViewDirCoT,vec3 vNormalCoT,vec2 texCoord,float parallaxScale) {float parallaxLimit=length(vViewDirCoT.xy)/vViewDirCoT.z;parallaxLimit*=parallaxScale;vec2 vOffsetDir=normalize(vViewDirCoT.xy);vec2 vMaxOffset=vOffsetDir*parallaxLimit;float numSamples=maxSamples+(dot(vViewDirCoT,vNormalCoT)*(minSamples-maxSamples));float stepSize=1.0/numSamples;float currRayHeight=1.0;vec2 vCurrOffset=vec2(0,0);vec2 vLastOffset=vec2(0,0);float lastSampledHeight=1.0;float currSampledHeight=1.0;bool keepWorking=true;for (int i=0; i<iMaxSamples; i++)
{currSampledHeight=texture2D(geometryNormalSampler,texCoord+vCurrOffset).w;if (!keepWorking)
{}
else if (currSampledHeight>currRayHeight)
{float delta1=currSampledHeight-currRayHeight;float delta2=(currRayHeight+stepSize)-lastSampledHeight;float ratio=delta1/(delta1+delta2);vCurrOffset=(ratio)* vLastOffset+(1.0-ratio)*vCurrOffset;keepWorking=false;}
else
{currRayHeight-=stepSize;vLastOffset=vCurrOffset;
#ifdef PARALLAX_RHS
vCurrOffset-=stepSize*vMaxOffset;
#else
vCurrOffset+=stepSize*vMaxOffset;
#endif
lastSampledHeight=currSampledHeight;}}
return vCurrOffset;}
vec2 parallaxOffset(vec3 viewDir,float heightScale)
{float height=texture2D(geometryNormalSampler,vGeometryNormalUV).w;vec2 texCoordOffset=heightScale*viewDir.xy*height;
#ifdef PARALLAX_RHS
return texCoordOffset;
#else
return -texCoordOffset;
#endif
}
#endif
`;O.IncludesShadersStore[uo]||(O.IncludesShadersStore[uo]=fo);var po={name:uo,shader:fo},mo=`openpbrConductorReflectance`,ho=`#define pbr_inline
ReflectanceParams conductorReflectance(in vec3 baseColor,in vec3 specularColor,in float specularWeight)
{ReflectanceParams outParams;
#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)
outParams.coloredF0=baseColor*specularWeight;outParams.coloredF90=specularColor*specularWeight;
#else
outParams.coloredF0=baseColor;outParams.coloredF90=vec3(1.0);
#endif
outParams.F0=1.0;outParams.F90=1.0;return outParams;}`;O.IncludesShadersStore[mo]||(O.IncludesShadersStore[mo]=ho);var go={name:mo,shader:ho},_o=`openpbrAmbientOcclusionFunctions`,es=`float compute_specular_occlusion(const float n_dot_v,const float metallic,const float ambient_occlusion,const float roughness)
{float specular_occlusion=saturate(pow(n_dot_v+ambient_occlusion,exp2(-16.0*roughness-1.0))-1.0+ambient_occlusion);return mix(specular_occlusion,1.0,metallic*square(1.0-roughness));}
`;O.IncludesShadersStore[_o]||(O.IncludesShadersStore[_o]=es);var ts={name:_o,shader:es},ns=`openpbrVolumeFunctions`,rs=`struct OpenPBRHomogeneousVolume {vec3 extinction_coeff; 
vec3 ss_albedo; 
vec3 multi_scatter_color; 
vec3 absorption_coeff; 
vec3 scatter_coeff; 
float anisotropy; };OpenPBRHomogeneousVolume computeOpenPBRTransmissionVolume(
in vec3 transmission_color,
in float transmission_depth,
in vec3 transmission_scatter,
in float anisotropy
)
{OpenPBRHomogeneousVolume volumeParams;volumeParams.absorption_coeff=vec3(0.0);volumeParams.scatter_coeff=vec3(0.0);volumeParams.anisotropy=anisotropy;
#ifdef GEOMETRY_THIN_WALLED
volumeParams.scatter_coeff=vec3(1.0);volumeParams.anisotropy=1.0; 
volumeParams.extinction_coeff=volumeParams.absorption_coeff+volumeParams.scatter_coeff;volumeParams.ss_albedo=vec3(1.0);
#else
if (transmission_depth>0.0) {vec3 invDepth=vec3(1./maxEps(transmission_depth));volumeParams.extinction_coeff=-log(maxEps(transmission_color.rgb))*invDepth;volumeParams.scatter_coeff=transmission_scatter.rgb*invDepth;volumeParams.absorption_coeff=volumeParams.extinction_coeff-volumeParams.scatter_coeff.rgb;float minCoeff=min3(volumeParams.absorption_coeff);if (minCoeff<0.0) {volumeParams.absorption_coeff-=vec3(minCoeff);}
volumeParams.extinction_coeff=volumeParams.absorption_coeff+volumeParams.scatter_coeff;volumeParams.ss_albedo=volumeParams.scatter_coeff/(volumeParams.extinction_coeff);} else {volumeParams.extinction_coeff=volumeParams.absorption_coeff+volumeParams.scatter_coeff;volumeParams.ss_albedo=vec3(0.0);}
#endif
return volumeParams;}
OpenPBRHomogeneousVolume computeOpenPBRSubsurfaceVolume(
in vec3 subsurface_color,
in float subsurface_radius,
in vec3 subsurface_radius_scale,
in float anisotropy
)
{OpenPBRHomogeneousVolume volumeParams;volumeParams.absorption_coeff=vec3(0.0);volumeParams.scatter_coeff=vec3(0.0);volumeParams.anisotropy=anisotropy;volumeParams.multi_scatter_color=subsurface_color;vec3 mfp=subsurface_radius_scale*vec3(subsurface_radius);volumeParams.extinction_coeff=vec3(1.0)/maxEps(mfp);volumeParams.ss_albedo=multiScatterToSingleScatterAlbedo(subsurface_color,anisotropy);volumeParams.scatter_coeff=volumeParams.ss_albedo*volumeParams.extinction_coeff;volumeParams.absorption_coeff=volumeParams.extinction_coeff-volumeParams.scatter_coeff.rgb;float minCoeff=min3(volumeParams.absorption_coeff);if (minCoeff<0.0) {volumeParams.absorption_coeff-=vec3(minCoeff);}
volumeParams.extinction_coeff=volumeParams.absorption_coeff+volumeParams.scatter_coeff;return volumeParams;}
vec3 sss_pdf(float r,vec3 d)
{d=max(vec3(1e-4f),d);return (exp(-r/d)+exp(-r/(3.0f*d)))/max(vec3(1e-5f),8.0f*PI*d*r);}
float sss_samples_pdf(float r,float d)
{d=max(1e-4f,d);return exp(-r/(3.0f*d))/(6.0f*PI*d*r);}
float sss_samples_icdf(float x,float d)
{d=max(1e-4f,d);x=max(1e-4f,x);return -3.0f*log(x)*d;}
float samples_scale(float x,float d)
{return 1.0f-exp(-x/(3.0f*d));}
vec3 sss_get_position(sampler2D depth_texture,vec2 tex_coord,vec2 render_resolution,mat4 inv_proj)
{vec4 P=vec4(tex_coord,texelFetch(depth_texture,ivec2(tex_coord*render_resolution),0).x,1.0f);P.xy=2.0f*P.xy-1.0f;P=inv_proj*P;return P.xyz/P.w;}
float sss_filter_scale(float currZ,mat4 proj)
{return 1.0f/dot(vec2(proj[2].w,proj[3].w),vec2(currZ,1.0f));}
float projective_to_pixels(float proj_dist,mat4 proj,vec2 resolution)
{return proj_dist*proj[1][1]*resolution.y;}
float pixels_to_projective(float pixel_dist,mat4 proj,vec2 resolution)
{return pixel_dist/(proj[1][1]*resolution.y);}
vec3 sss_convolve(sampler2D sss_irradiance_texture,sampler2D depth_texture,vec2 render_resolution,vec3 d,mat4 proj,mat4 inv_proj,int sample_count,vec2 noise)
{vec2 tex_coord=gl_FragCoord.xy/render_resolution;vec3 unconvolved_irradiance=texelFetch(sss_irradiance_texture,ivec2(gl_FragCoord.xy),0).rgb;vec3 curr_pos=sss_get_position(depth_texture,tex_coord,render_resolution,inv_proj);float dmax=max3(d);float max_dmax=0.1*float(sample_count);if (dmax>max_dmax)
{d.rgb*=max_dmax/dmax;dmax=max_dmax;}
float dz=dmax*sss_filter_scale(curr_pos.z,proj);mat2 projMat2d=mat2(proj);if (determinant(projMat2d)*dz<1e-4f)
return unconvolved_irradiance;float overscan_size_in_pixels=max(render_resolution.x,render_resolution.y)*0.1;const float filter_crop_ratio=0.8f; 
float crop_radius=projective_to_pixels(sss_samples_icdf(1.0f-filter_crop_ratio,dz),proj,render_resolution);if (crop_radius>overscan_size_in_pixels)
{d.rgb*=overscan_size_in_pixels/crop_radius;dz*=overscan_size_in_pixels/crop_radius;}
float filter_samples_scale=samples_scale(pixels_to_projective(overscan_size_in_pixels,proj,render_resolution),dz);vec3 irradiance_sum=vec3(0.0f);vec3 weight_sum=vec3(0.0f);for (int i=0; i<sample_count; i++)
{vec2 r=fract(plasticSequence(uint(i))+noise);r.x*=TWO_PI;r.y*=filter_samples_scale;float icdf=sss_samples_icdf(1.0-r.y,dz);vec2 sample_uv=tex_coord+icdf*projMat2d*vec2(cos(r.x),sin(r.x));vec4 sss_irradiance=texelFetch(sss_irradiance_texture,ivec2(sample_uv*render_resolution),0);float dist=distance(curr_pos,sss_get_position(depth_texture,sample_uv,render_resolution,inv_proj));if (dist>0.0f)
{vec3 weights=sss_irradiance.a/sss_samples_pdf(icdf,dz)*sss_pdf(dist,d.rgb);irradiance_sum+=weights*sss_irradiance.rgb;weight_sum+=weights;}}
return vec3(weight_sum.r<1e-5f ? unconvolved_irradiance.r : irradiance_sum.r/weight_sum.r,
weight_sum.g<1e-5f ? unconvolved_irradiance.g : irradiance_sum.g/weight_sum.g,
weight_sum.b<1e-5f ? unconvolved_irradiance.b : irradiance_sum.b/weight_sum.b);}`;O.IncludesShadersStore[ns]||(O.IncludesShadersStore[ns]=rs);var is={name:ns,shader:rs},as=`openpbrNormalMapFragment`,os=`vec2 uvOffset=vec2(0.0,0.0);
#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)
#ifdef NORMALXYSCALE
float normalScale=1.0;
#elif defined(GEOMETRY_NORMAL)
float normalScale=vGeometryNormalInfos.y;
#else
float normalScale=1.0;
#endif
#if defined(TANGENT) && defined(NORMAL)
mat3 TBN=vTBN;
#elif defined(GEOMETRY_NORMAL)
vec2 TBNUV=gl_FrontFacing ? vGeometryNormalUV : -vGeometryNormalUV;mat3 TBN=cotangent_frame(normalW*normalScale,vPositionW,TBNUV,vTangentSpaceParams);
#elif defined(GEOMETRY_COAT_NORMAL)
vec2 TBNUV=gl_FrontFacing ? vGeometryCoatNormalUV : -vGeometryCoatNormalUV;mat3 TBN=cotangent_frame(normalW*normalScale,vPositionW,TBNUV,vTangentSpaceParams);
#else
vec2 TBNUV=gl_FrontFacing ? vDetailUV : -vDetailUV;mat3 TBN=cotangent_frame(normalW*normalScale,vPositionW,TBNUV,vec2(1.,1.));
#endif
#elif defined(ANISOTROPIC) || defined(FUZZ)
#if defined(TANGENT) && defined(NORMAL)
mat3 TBN=vTBN;
#else
vec2 TBNUV=gl_FrontFacing ? vMainUV1 : -vMainUV1;mat3 TBN=cotangent_frame(normalW,vPositionW,TBNUV,vec2(1.,1.));
#endif
#endif
#ifdef PARALLAX
mat3 invTBN=transposeMat3(TBN);
#ifdef PARALLAXOCCLUSION
#else
#endif
#endif
#ifdef DETAIL
vec4 detailColor=texture2D(detailSampler,vDetailUV+uvOffset);vec2 detailNormalRG=detailColor.wy*2.0-1.0;float detailNormalB=sqrt(1.-saturate(dot(detailNormalRG,detailNormalRG)));vec3 detailNormal=vec3(detailNormalRG,detailNormalB);
#endif
#ifdef GEOMETRY_COAT_NORMAL
coatNormalW=perturbNormal(TBN,TEXRD(geometryCoatNormalSampler,vGeometryCoatNormalUV+uvOffset).xyz,vGeometryCoatNormalInfos.y);
#endif
#ifdef GEOMETRY_NORMAL
#ifdef OBJECTSPACE_NORMALMAP
#define CUSTOM_FRAGMENT_BUMP_FRAGMENT
normalW=normalize(TEXRD(geometryNormalSampler,vGeometryNormalUV).xyz *2.0-1.0);normalW=normalize(mat3(normalMatrix)*normalW);
#elif !defined(DETAIL)
normalW=perturbNormal(TBN,TEXRD(geometryNormalSampler,vGeometryNormalUV+uvOffset).xyz,vGeometryNormalInfos.y);
#else
vec3 sampledNormal=TEXRD(geometryNormalSampler,vGeometryNormalUV+uvOffset).xyz*2.0-1.0;
#if DETAIL_NORMALBLENDMETHOD==0 
detailNormal.xy*=vDetailInfos.z;vec3 blendedNormal=normalize(vec3(sampledNormal.xy+detailNormal.xy,sampledNormal.z*detailNormal.z));
#elif DETAIL_NORMALBLENDMETHOD==1 
detailNormal.xy*=vDetailInfos.z;sampledNormal+=vec3(0.0,0.0,1.0);detailNormal*=vec3(-1.0,-1.0,1.0);vec3 blendedNormal=sampledNormal*dot(sampledNormal,detailNormal)/sampledNormal.z-detailNormal;
#endif
normalW=perturbNormalBase(TBN,blendedNormal,vGeometryNormalInfos.y);
#endif
#elif defined(DETAIL)
detailNormal.xy*=vDetailInfos.z;normalW=perturbNormalBase(TBN,detailNormal,vDetailInfos.z);
#endif
`;O.IncludesShadersStore[as]||(O.IncludesShadersStore[as]=os);var ss={name:as,shader:os},cs=`openpbrBlockNormalFinal`,ls=`#if defined(FORCENORMALFORWARD) && defined(NORMAL)
vec3 faceNormal=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;
#if defined(TWOSIDEDLIGHTING)
faceNormal=gl_FrontFacing ? faceNormal : -faceNormal;
#endif
normalW*=sign(dot(normalW,faceNormal));coatNormalW*=sign(dot(coatNormalW,faceNormal));
#endif
#if defined(TWOSIDEDLIGHTING) && defined(NORMAL)
#if defined(MIRRORED)
normalW=gl_FrontFacing ? -normalW : normalW;coatNormalW=gl_FrontFacing ? -coatNormalW : coatNormalW;
#else
normalW=gl_FrontFacing ? normalW : -normalW;coatNormalW=gl_FrontFacing ? coatNormalW : -coatNormalW;
#endif
#endif
`;O.IncludesShadersStore[cs]||(O.IncludesShadersStore[cs]=ls);var us={name:cs,shader:ls},ds=`openpbrBaseLayerData`,fs=`vec3 base_color=vec3(0.8);float base_metalness=0.0;float base_diffuse_roughness=0.0;float specular_weight=1.0;float specular_roughness=0.3;vec3 specular_color=vec3(1.0);float specular_roughness_anisotropy=0.0;float specular_ior=1.5;float alpha=1.0;vec2 geometry_tangent=vec2(1.0,0.0);float geometry_thickness=0.0;
#ifdef BASE_WEIGHT
vec4 baseWeightFromTexture=TEXRD(baseWeightSampler,vBaseWeightUV+uvOffset);
#endif
#ifdef BASE_COLOR
vec4 baseColorFromTexture=TEXRD(baseColorSampler,vBaseColorUV+uvOffset);
#endif
#ifdef BASE_METALNESS
vec4 metallicFromTexture=TEXRD(baseMetalnessSampler,vBaseMetalnessUV+uvOffset);
#endif
#if defined(SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN) && defined(BASE_METALNESS)
float roughnessFromTexture=metallicFromTexture.g;
#elif defined(SPECULAR_ROUGHNESS)
float roughnessFromTexture=TEXRD(specularRoughnessSampler,vSpecularRoughnessUV+uvOffset).r;
#endif
#ifdef GEOMETRY_TANGENT
vec3 geometryTangentFromTexture=TEXRD(geometryTangentSampler,vGeometryTangentUV+uvOffset).rgb;
#endif
#ifdef SPECULAR_ROUGHNESS_ANISOTROPY
float anisotropyFromTexture=TEXRD(specularRoughnessAnisotropySampler,vSpecularRoughnessAnisotropyUV+uvOffset).r*vSpecularRoughnessAnisotropyInfos.y;
#endif
#ifdef BASE_DIFFUSE_ROUGHNESS
float baseDiffuseRoughnessFromTexture=TEXRD(baseDiffuseRoughnessSampler,vBaseDiffuseRoughnessUV+uvOffset).r;
#endif
#ifdef GEOMETRY_OPACITY
vec4 opacityFromTexture=TEXRD(geometryOpacitySampler,vGeometryOpacityUV+uvOffset);
#endif
#ifdef GEOMETRY_THICKNESS
vec4 thicknessFromTexture=TEXRD(geometryThicknessSampler,vGeometryThicknessUV+uvOffset);
#endif
#ifdef DECAL
vec4 decalFromTexture=texture2D(decalSampler,vDecalUV+uvOffset);
#endif
#ifdef SPECULAR_COLOR
vec4 specularColorFromTexture=TEXRD(specularColorSampler,vSpecularColorUV+uvOffset);
#endif
#ifdef SPECULAR_WEIGHT
#ifdef SPECULAR_WEIGHT_IN_ALPHA
float specularWeightFromTexture=TEXRD(specularWeightSampler,vSpecularWeightUV+uvOffset).a;
#else
float specularWeightFromTexture=TEXRD(specularWeightSampler,vSpecularWeightUV+uvOffset).r;
#endif
#endif
#if defined(ANISOTROPIC) || defined(FUZZ) || defined(REFRACTED_BACKGROUND) || defined(USE_IRRADIANCE_TEXTURE_FOR_SCATTERING)
vec3 noise=vec3(2.0)*TEXRD(blueNoiseSampler,gl_FragCoord.xy/256.0).xyz-vec3(1.0);
#endif
base_color=vBaseColor.rgb;
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
base_color*=vColor.rgb;
#endif
base_color*=vec3(vBaseWeight);alpha*=vBaseColor.a;base_metalness=vReflectanceInfo.x;base_diffuse_roughness=vBaseDiffuseRoughness;specular_roughness=vReflectanceInfo.y;specular_color=vSpecularColor.rgb;specular_weight=vReflectanceInfo.a;specular_ior=vReflectanceInfo.z;specular_roughness_anisotropy=vSpecularAnisotropy.b;geometry_tangent=vSpecularAnisotropy.rg;geometry_thickness=vGeometryThickness;
#ifdef BASE_COLOR
#ifdef BASE_COLOR_GAMMA
base_color*=toLinearSpace(baseColorFromTexture.rgb);
#else
base_color*=baseColorFromTexture.rgb;
#endif
base_color*=vBaseColorInfos.y;
#endif
#ifdef BASE_WEIGHT
base_color*=baseWeightFromTexture.r;
#endif
#ifdef GEOMETRY_OPACITY
alpha*=opacityFromTexture.r;alpha*=vGeometryOpacityInfos.y;
#elif defined(BASE_COLOR) && defined(ALPHA_FROM_BASE_COLOR_TEXTURE)
alpha*=baseColorFromTexture.a;
#endif
#ifdef GEOMETRY_THICKNESS
#ifdef GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL
geometry_thickness*=thicknessFromTexture.g;
#else
geometry_thickness*=thicknessFromTexture.r;
#endif
geometry_thickness*=vGeometryThicknessInfos.y;
#endif
#ifdef ALPHATEST
#if DEBUGMODE != 88
if (alpha<ALPHATESTVALUE)
discard;
#endif
#ifndef ALPHABLEND
alpha=1.0;
#endif
#endif
#if defined(ALPHABLEND) && defined(TRANSPARENCY_MODE_BLENDS)
#if defined(BASE_COLOR) && defined(ALPHA_FROM_BASE_COLOR_TEXTURE) && defined(GEOMETRY_OPACITY)
alpha*=baseColorFromTexture.a;
#endif
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
#endif
#ifdef BASE_METALNESS
#ifdef BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE
base_metalness*=metallicFromTexture.b;
#else
base_metalness*=metallicFromTexture.r;
#endif
#endif
#ifdef BASE_DIFFUSE_ROUGHNESS
base_diffuse_roughness*=baseDiffuseRoughnessFromTexture*vBaseDiffuseRoughnessInfos.y;
#endif
#ifdef SPECULAR_COLOR
#ifdef SPECULAR_COLOR_GAMMA
specular_color*=toLinearSpace(specularColorFromTexture.rgb);
#else
specular_color*=specularColorFromTexture.rgb;
#endif
#endif
#if defined(SPECULAR_COLOR) && defined(SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE)
specular_weight*=specularColorFromTexture.a;
#elif defined(SPECULAR_WEIGHT)
specular_weight*=specularWeightFromTexture;
#endif
#if defined(SPECULAR_ROUGHNESS) || (defined(SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN) && defined(BASE_METALNESS))
specular_roughness*=roughnessFromTexture;
#endif
#ifdef GEOMETRY_TANGENT
{vec2 tangentFromTexture=normalize(geometryTangentFromTexture.xy*2.0-1.0);float tangent_angle_texture=atan(tangentFromTexture.y,tangentFromTexture.x);float tangent_angle_uniform=atan(geometry_tangent.y,geometry_tangent.x);float tangent_angle=tangent_angle_texture+tangent_angle_uniform;geometry_tangent=vec2(cos(tangent_angle),sin(tangent_angle));}
#endif
#if defined(GEOMETRY_TANGENT) && defined(SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE)
specular_roughness_anisotropy*=geometryTangentFromTexture.b;
#elif defined(SPECULAR_ROUGHNESS_ANISOTROPY)
specular_roughness_anisotropy*=anisotropyFromTexture;
#endif
#ifdef DETAIL
float detailRoughness=mix(0.5,detailColor.b,vDetailInfos.w);float loLerp=mix(0.,specular_roughness,detailRoughness*2.);float hiLerp=mix(specular_roughness,1.,(detailRoughness-0.5)*2.);specular_roughness=mix(loLerp,hiLerp,step(detailRoughness,0.5));
#endif
#ifdef USE_GLTF_STYLE_ANISOTROPY
float baseAlpha=specular_roughness*specular_roughness;float roughnessT=mix(baseAlpha,1.0,specular_roughness_anisotropy*specular_roughness_anisotropy);float roughnessB=baseAlpha;specular_roughness_anisotropy=1.0-roughnessB/max(roughnessT,0.00001);specular_roughness=sqrt(roughnessT/sqrt(2.0/(1.0+(1.0-specular_roughness_anisotropy)*(1.0-specular_roughness_anisotropy))));
#endif
`;O.IncludesShadersStore[ds]||(O.IncludesShadersStore[ds]=fs);var ps={name:ds,shader:fs},ms=`openpbrCoatLayerData`,hs=`float coat_weight=0.0;vec3 coat_color=vec3(1.0);float coat_roughness=0.0;float coat_roughness_anisotropy=0.0;float coat_ior=1.6;float coat_darkening=1.0;vec2 geometry_coat_tangent=vec2(1.0,0.0);
#ifdef COAT_WEIGHT
vec4 coatWeightFromTexture=TEXRD(coatWeightSampler,vCoatWeightUV+uvOffset);
#endif
#ifdef COAT_COLOR
vec4 coatColorFromTexture=TEXRD(coatColorSampler,vCoatColorUV+uvOffset);
#endif
#ifdef COAT_ROUGHNESS
vec4 coatRoughnessFromTexture=TEXRD(coatRoughnessSampler,vCoatRoughnessUV+uvOffset);
#endif
#ifdef COAT_ROUGHNESS_ANISOTROPY
float coatRoughnessAnisotropyFromTexture=TEXRD(coatRoughnessAnisotropySampler,vCoatRoughnessAnisotropyUV+uvOffset).r;
#endif
#ifdef COAT_DARKENING
vec4 coatDarkeningFromTexture=TEXRD(coatDarkeningSampler,vCoatDarkeningUV+uvOffset);
#endif
#ifdef GEOMETRY_COAT_TANGENT
vec3 geometryCoatTangentFromTexture=TEXRD(geometryCoatTangentSampler,vGeometryCoatTangentUV+uvOffset).rgb;
#endif
coat_color=vCoatColor.rgb;coat_weight=vCoatWeight;coat_roughness=vCoatRoughness;coat_roughness_anisotropy=vCoatRoughnessAnisotropy;coat_ior=vCoatIor;coat_darkening=vCoatDarkening;geometry_coat_tangent=vGeometryCoatTangent.rg;
#ifdef COAT_WEIGHT
coat_weight*=coatWeightFromTexture.r;
#endif
#ifdef COAT_COLOR
#ifdef COAT_COLOR_GAMMA
coat_color*=toLinearSpace(coatColorFromTexture.rgb);
#else
coat_color*=coatColorFromTexture.rgb;
#endif
coat_color*=vCoatColorInfos.y;
#endif
#ifdef COAT_ROUGHNESS
#ifdef COAT_ROUGHNESS_FROM_GREEN_CHANNEL
coat_roughness*=coatRoughnessFromTexture.g;
#else
coat_roughness*=coatRoughnessFromTexture.r;
#endif
#endif
#if defined(GEOMETRY_COAT_TANGENT) && defined(COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE)
coat_roughness_anisotropy*=geometryCoatTangentFromTexture.b;
#elif defined(COAT_ROUGHNESS_ANISOTROPY)
coat_roughness_anisotropy*=coatRoughnessAnisotropyFromTexture;
#endif
#ifdef COAT_DARKENING
coat_darkening*=coatDarkeningFromTexture.r;
#endif
#ifdef GEOMETRY_COAT_TANGENT
{vec2 tangentFromTexture=normalize(geometryCoatTangentFromTexture.xy*2.0-1.0);float tangent_angle_texture=atan(tangentFromTexture.y,tangentFromTexture.x);float tangent_angle_uniform=atan(geometry_coat_tangent.y,geometry_coat_tangent.x);float tangent_angle=tangent_angle_texture+tangent_angle_uniform;geometry_coat_tangent=vec2(cos(tangent_angle),sin(tangent_angle));}
#endif
#ifdef USE_GLTF_STYLE_ANISOTROPY
float coatAlpha=coat_roughness*coat_roughness;float coatRoughnessT=mix(coatAlpha,1.0,coat_roughness_anisotropy*coat_roughness_anisotropy);float coatRoughnessB=coatAlpha;coat_roughness_anisotropy=1.0-coatRoughnessB/max(coatRoughnessT,0.00001);coat_roughness=sqrt(coatRoughnessT/sqrt(2.0/(1.0+(1.0-coat_roughness_anisotropy)*(1.0-coat_roughness_anisotropy))));
#endif
`;O.IncludesShadersStore[ms]||(O.IncludesShadersStore[ms]=hs);var gs={name:ms,shader:hs},_s=`openpbrThinFilmLayerData`,ec=`#ifdef THIN_FILM
float thin_film_weight=vThinFilmWeight;float thin_film_thickness=vThinFilmThickness.r*1000.0; 
float thin_film_ior=vThinFilmIor;
#ifdef THIN_FILM_WEIGHT
float thinFilmWeightFromTexture=TEXRD(thinFilmWeightSampler,vThinFilmWeightUV+uvOffset).r*vThinFilmWeightInfos.y;
#endif
#ifdef THIN_FILM_THICKNESS
float thinFilmThicknessFromTexture=TEXRD(thinFilmThicknessSampler,vThinFilmThicknessUV+uvOffset).g*vThinFilmThicknessInfos.y;
#endif
#ifdef THIN_FILM_WEIGHT
thin_film_weight*=thinFilmWeightFromTexture;
#endif
#ifdef THIN_FILM_THICKNESS
thin_film_thickness*=thinFilmThicknessFromTexture;
#endif
float thin_film_ior_scale=clamp(2.0f*abs(thin_film_ior-1.0f),0.0f,1.0f);
#endif
`;O.IncludesShadersStore[_s]||(O.IncludesShadersStore[_s]=ec);var tc={name:_s,shader:ec},nc=`openpbrFuzzLayerData`,rc=`float fuzz_weight=0.0;vec3 fuzz_color=vec3(1.0);float fuzz_roughness=0.0;
#ifdef FUZZ
#ifdef FUZZ_WEIGHT
vec4 fuzzWeightFromTexture=TEXRD(fuzzWeightSampler,vFuzzWeightUV+uvOffset);
#endif
#ifdef FUZZ_COLOR
vec4 fuzzColorFromTexture=TEXRD(fuzzColorSampler,vFuzzColorUV+uvOffset);
#endif
#ifdef FUZZ_ROUGHNESS
vec4 fuzzRoughnessFromTexture=TEXRD(fuzzRoughnessSampler,vFuzzRoughnessUV+uvOffset);
#endif
fuzz_color=vFuzzColor.rgb;fuzz_weight=vFuzzWeight;fuzz_roughness=vFuzzRoughness;
#ifdef FUZZ_WEIGHT
fuzz_weight*=fuzzWeightFromTexture.r;
#endif
#ifdef FUZZ_COLOR
#ifdef FUZZ_COLOR_GAMMA
fuzz_color*=toLinearSpace(fuzzColorFromTexture.rgb);
#else
fuzz_color*=fuzzColorFromTexture.rgb;
#endif
fuzz_color*=vFuzzColorInfos.y;
#endif
#if defined(FUZZ_ROUGHNESS) && defined(FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA)
fuzz_roughness*=fuzzRoughnessFromTexture.a;
#elif defined(FUZZ_ROUGHNESS)
fuzz_roughness*=fuzzRoughnessFromTexture.r;
#endif
#endif
`;O.IncludesShadersStore[nc]||(O.IncludesShadersStore[nc]=rc);var ic={name:nc,shader:rc},ac=`openpbrAmbientOcclusionData`,oc=`vec3 ambient_occlusion=vec3(1.0);float specular_ambient_occlusion=1.0;float coat_specular_ambient_occlusion=1.0;
#ifdef AMBIENT_OCCLUSION
vec3 ambientOcclusionFromTexture=TEXRD(ambientOcclusionSampler,vAmbientOcclusionUV+uvOffset).rgb;ambient_occlusion=vec3(ambientOcclusionFromTexture.r*vAmbientOcclusionInfos.y+(1.0-vAmbientOcclusionInfos.y));
#endif
`;O.IncludesShadersStore[ac]||(O.IncludesShadersStore[ac]=oc);var sc={name:ac,shader:oc},cc=`openpbrBackgroundTransmission`,lc=`vec4 slab_translucent_background=vec4(0.,0.,0.,1.);
#ifdef REFRACTED_BACKGROUND
{float refractionLOD=min(transmission_roughness,0.8)*vBackgroundRefractionInfos.x;float lodTexelSize=pow(2.0,refractionLOD-vBackgroundRefractionInfos.x);
#if defined(DISPERSION) && !defined(GEOMETRY_THIN_WALLED)
{
#ifdef REFRACTION_HIGH_QUALITY_BLUR
{vec3 dispResult=vec3(0.0);vec3 dispWeight=vec3(0.0);vec2 noiseOffset=noise.xy*(refractionLOD>0.0 ? lodTexelSize : 0.0);for (int k=0; k<6; k++) {float t=(float(k)+noise.y)/6.0;float t_rg=clamp(t*2.0,0.0,1.0);float t_gb=clamp((t-0.5)*2.0,0.0,1.0);vec3 refVec=mix(mix(refractedViewVectors[0],refractedViewVectors[1],t_rg),refractedViewVectors[2],t_gb);vec3 uvw=backgroundRefractionUVW(vPositionW+refVec*geometry_thickness);vec2 coords=uvw.xy/uvw.z;coords.y=1.0-coords.y;vec4 s=sampleBackgroundRefraction(coords+noiseOffset,refractionLOD);float rw=max(0.0,1.0-2.0*t);float gw=max(0.0,1.0-abs(2.0*t-1.0));float bw=max(0.0,2.0*t-1.0);vec3 w=vec3(rw,gw,bw);dispResult+=s.rgb*w;dispWeight+=w;}
slab_translucent_background=vec4(dispResult/max(dispWeight,vec3(1e-6)),1.0);}
#else
for (int i=0; i<3; i++) {vec3 refractedViewVector=refractedViewVectors[i];vec3 uvw=backgroundRefractionUVW(vPositionW+refractedViewVector*geometry_thickness);vec2 coords=uvw.xy/uvw.z;coords.y=1.0-coords.y;if (refractionLOD>0.0) {vec2 noiseOffset=noise.xy*lodTexelSize;slab_translucent_background[i]=sampleBackgroundRefraction(coords+noiseOffset,refractionLOD)[i];} else {slab_translucent_background[i]=sampleBackgroundRefraction(coords,0.0)[i];}}
#endif
}
#else
{vec3 refractionUVW=backgroundRefractionUVW(vPositionW+refractedViewVector*geometry_thickness);vec2 refractionCoords=refractionUVW.xy/refractionUVW.z;refractionCoords.y=1.0-refractionCoords.y;if (refractionLOD>0.0) {
#ifdef REFRACTION_HIGH_QUALITY_BLUR
float cosA=cos(noise.x*PI);float sinA=sin(noise.x*PI);vec2 u=vec2( cosA,sinA)*(0.5*lodTexelSize);vec2 v=vec2(-sinA,cosA)*(0.5*lodTexelSize);slab_translucent_background=0.25*(
sampleBackgroundRefraction(refractionCoords+u+v,refractionLOD) +
sampleBackgroundRefraction(refractionCoords-u+v,refractionLOD) +
sampleBackgroundRefraction(refractionCoords+u-v,refractionLOD) +
sampleBackgroundRefraction(refractionCoords-u-v,refractionLOD)
);
#else
vec2 noiseOffset=noise.xy*lodTexelSize;slab_translucent_background=sampleBackgroundRefraction(refractionCoords+noiseOffset,refractionLOD);
#endif
} else {slab_translucent_background=sampleBackgroundRefraction(refractionCoords,0.0);}}
#endif
}
#endif
`;O.IncludesShadersStore[cc]||(O.IncludesShadersStore[cc]=lc);var uc={name:cc,shader:lc},dc=`openpbrEnvironmentLighting`,fc=`#if defined(REFLECTION) || defined(REFRACTED_BACKGROUND)
vec3 coatAbsorption=vec3(1.0);float coatIblFresnel=0.0;if (coat_weight>0.0) {coatIblFresnel=computeDielectricIblFresnel(coatReflectance,coatGeoInfo.environmentBrdf);float hemisphere_avg_fresnel=coatReflectance.F0+0.5*(1.0-coatReflectance.F0);float averageReflectance=(coatIblFresnel+hemisphere_avg_fresnel)*0.5;float roughnessFactor=1.0-coat_roughness*0.5;averageReflectance*=roughnessFactor;float darkened_transmission=(1.0-averageReflectance)*(1.0-averageReflectance);darkened_transmission=mix(1.0,darkened_transmission,coat_darkening);float sin2=1.0-coatGeoInfo.NdotV*coatGeoInfo.NdotV;sin2=sin2/(coat_ior*coat_ior)*coat_weight;float cos_t=sqrt(1.0-sin2);float coatPathLength=1.0/cos_t;float effectivePathLength=coatPathLength*coat_weight;vec3 colored_transmission=pow(coat_color,vec3(effectivePathLength));coatAbsorption=colored_transmission*mix(1.0,darkened_transmission,coat_weight);}
#endif
#ifdef REFLECTION
#if defined(FUZZ) && defined(FUZZENVIRONMENTBRDF)
vec3 environmentFuzzBrdf=getFuzzBRDFLookup(fuzzGeoInfo.NdotV,sqrt(fuzz_roughness));
#endif
vec3 baseDiffuseEnvironmentLight=sampleIrradiance(
normalW
#if defined(NORMAL) && defined(USESPHERICALINVERTEX)
,vEnvironmentIrradiance
#endif
#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defined(USEIRRADIANCEMAP) && defined(REFLECTIONMAP_3D))
,reflectionMatrix
#endif
#ifdef USEIRRADIANCEMAP
,irradianceSampler
#ifdef USE_IRRADIANCE_DOMINANT_DIRECTION
,vReflectionDominantDirection
#endif
#endif
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#ifdef IBL_CDF_FILTERING
,icdfSampler
#endif
#endif
,vReflectionInfos
,viewDirectionW
,base_diffuse_roughness
,base_color
);
#ifdef REFLECTIONMAP_3D
vec3 reflectionCoords=vec3(0.,0.,0.);
#else
vec2 reflectionCoords=vec2(0.,0.);
#endif
float specularAlphaG=specular_roughness*specular_roughness;
#ifdef ANISOTROPIC_BASE
vec3 baseSpecularEnvironmentLight=sampleRadianceAnisotropic(specularAlphaG,vReflectionMicrosurfaceInfos.rgb,vReflectionInfos
,baseGeoInfo
,normalW
,viewDirectionW
,vPositionW
,noise
,false 
,1.0 
,reflectionSampler
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
);
#else
reflectionCoords=createReflectionCoords(vPositionW,normalW);vec3 baseSpecularEnvironmentLight=sampleRadiance(specularAlphaG,vReflectionMicrosurfaceInfos.rgb,vReflectionInfos
,baseGeoInfo
,reflectionSampler
,reflectionCoords
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
);
#endif
#ifdef ANISOTROPIC_BASE
baseSpecularEnvironmentLight=mix(baseSpecularEnvironmentLight.rgb,baseDiffuseEnvironmentLight,specularAlphaG*specularAlphaG*max(1.0-baseGeoInfo.anisotropy,0.3));
#else
baseSpecularEnvironmentLight=mix(baseSpecularEnvironmentLight.rgb,baseDiffuseEnvironmentLight,specularAlphaG);
#endif
vec3 coatEnvironmentLight=vec3(0.,0.,0.);if (coat_weight>0.0) {
#ifdef REFLECTIONMAP_3D
vec3 reflectionCoords=vec3(0.,0.,0.);
#else
vec2 reflectionCoords=vec2(0.,0.);
#endif
reflectionCoords=createReflectionCoords(vPositionW,coatNormalW);float coatAlphaG=coat_roughness*coat_roughness;
#ifdef ANISOTROPIC_COAT
coatEnvironmentLight=sampleRadianceAnisotropic(coatAlphaG,vReflectionMicrosurfaceInfos.rgb,vReflectionInfos
,coatGeoInfo
,coatNormalW
,viewDirectionW
,vPositionW
,noise
,false 
,1.0 
,reflectionSampler
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
);
#else
coatEnvironmentLight=sampleRadiance(coatAlphaG,vReflectionMicrosurfaceInfos.rgb,vReflectionInfos
,coatGeoInfo
,reflectionSampler
,reflectionCoords
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
);
#endif
}
#if defined(FUZZ) && defined(FUZZENVIRONMENTBRDF)
float modifiedFuzzRoughness=clamp(fuzz_roughness*fuzz_roughness*(1.0+0.5*environmentFuzzBrdf.y),0.0,1.0);vec3 fuzzEnvironmentLight=vec3(0.0);float fuzzIblFresnel=min(environmentFuzzBrdf.z*2.0,1.0);vec2 viewTangent=vec2(dot(viewDirectionW,fuzzTangent),dot(viewDirectionW,fuzzBitangent));float centerAngle=atan(viewTangent.y,viewTangent.x);for (int i=0; i<FUZZ_IBL_SAMPLES; ++i) {float angle=centerAngle+(float(i)/float(FUZZ_IBL_SAMPLES)-0.5+noise.x/float(FUZZ_IBL_SAMPLES))*3.141592;vec3 fiberCylinderNormal=normalize(cos(angle)*fuzzTangent+sin(angle)*fuzzBitangent);vec3 fuzzReflectionCoords=vec3(reflectionMatrix*vec4(fiberCylinderNormal,0));vec3 radianceSample=sampleRadiance(modifiedFuzzRoughness,vReflectionMicrosurfaceInfos.rgb,vReflectionInfos
,fuzzGeoInfo
,reflectionSampler
,fuzzReflectionCoords
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
);fuzzEnvironmentLight+=radianceSample;}
fuzzEnvironmentLight/=float(FUZZ_IBL_SAMPLES);
#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL)
vec3 fuzzDiffuseEnvironmentLight=sampleIrradiance(
fuzzNormalW
#if defined(NORMAL) && defined(USESPHERICALINVERTEX)
,vEnvironmentIrradiance
#endif
#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defined(USEIRRADIANCEMAP) && defined(REFLECTIONMAP_3D))
,reflectionMatrix
#endif
#ifdef USEIRRADIANCEMAP
,irradianceSampler
#ifdef USE_IRRADIANCE_DOMINANT_DIRECTION
,vReflectionDominantDirection
#endif
#endif
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#ifdef IBL_CDF_FILTERING
,icdfSampler
#endif
#endif
,vReflectionInfos
,viewDirectionW
,0.0
,vec3(1.0)
);
#else
vec3 fuzzDiffuseEnvironmentLight=baseDiffuseEnvironmentLight;
#endif
fuzzEnvironmentLight=mix(min(fuzzEnvironmentLight,fuzzDiffuseEnvironmentLight),fuzzDiffuseEnvironmentLight,modifiedFuzzRoughness);
#endif
float dielectricIblFresnel=computeDielectricIblFresnel(baseDielectricReflectance,baseGeoInfo.environmentBrdf);vec3 dielectricIblColoredFresnel=dielectricIblFresnel*specular_color;
#ifdef THIN_FILM
float thin_film_cos_theta=max(baseGeoInfo.NdotV,specularAlphaG);float thin_film_desaturation_scale=(thin_film_ior-1.0)*sqrt(thin_film_thickness*0.001*thin_film_cos_theta);float tf_brdf_x=baseGeoInfo.environmentBrdf.x;float tf_E_ss =baseGeoInfo.environmentBrdf.y;vec3 thinFilmDielectricF0=evalIridescence(thin_film_outside_ior,thin_film_ior,1.0,thin_film_thickness,vec3(baseDielectricReflectance.F0));thinFilmDielectricF0=mix(thinFilmDielectricF0,vec3(dot(thinFilmDielectricF0,vec3(0.3333))),thin_film_desaturation_scale);vec3 thinFilmDielectricDir=evalIridescence(thin_film_outside_ior,thin_film_ior,thin_film_cos_theta,thin_film_thickness,vec3(baseDielectricReflectance.F0));thinFilmDielectricDir=mix(thinFilmDielectricDir,vec3(dot(thinFilmDielectricDir,vec3(0.3333))),thin_film_desaturation_scale);float tf_f0d_avg =dot(thinFilmDielectricF0, vec3(0.3333));float tf_dird_avg=dot(thinFilmDielectricDir,vec3(0.3333));vec3 thinFilmDielectricFresnel=thinFilmDielectricDir*(tf_f0d_avg/max(tf_dird_avg,1e-5));vec3 tf_E_dielectric=(vec3(1.0)-thinFilmDielectricFresnel)*vec3(tf_brdf_x)+thinFilmDielectricFresnel*vec3(tf_E_ss);vec3 tf_F_avg_dielectric=thinFilmDielectricFresnel+(vec3(1.0)-thinFilmDielectricFresnel)/21.0;vec3 tf_ECF_dielectric=vec3(1.0)+tf_F_avg_dielectric*(vec3(1.0)/vec3(tf_E_ss)-vec3(1.0));thinFilmDielectricFresnel=clamp(tf_E_dielectric*tf_ECF_dielectric,vec3(0.0),vec3(1.0));dielectricIblColoredFresnel=mix(dielectricIblColoredFresnel,thinFilmDielectricFresnel*specular_color,thin_film_weight*thin_film_ior_scale);dielectricIblFresnel=max(dielectricIblColoredFresnel.r,max(dielectricIblColoredFresnel.g,dielectricIblColoredFresnel.b));
#endif
vec3 conductorIblFresnel=computeConductorIblFresnel(baseConductorReflectance,baseGeoInfo.environmentBrdf);
#ifdef THIN_FILM
vec3 thinFilmConductorF0=evalIridescence(thin_film_outside_ior,thin_film_ior,1.0,thin_film_thickness,baseConductorReflectance.coloredF0);thinFilmConductorF0=mix(thinFilmConductorF0,vec3(dot(thinFilmConductorF0,vec3(0.3333))),thin_film_desaturation_scale);vec3 thinFilmConductorDir=evalIridescence(thin_film_outside_ior,thin_film_ior,thin_film_cos_theta,thin_film_thickness,baseConductorReflectance.coloredF0);thinFilmConductorDir=mix(thinFilmConductorDir,vec3(dot(thinFilmConductorDir,vec3(0.3333))),thin_film_desaturation_scale);float tf_f0c_avg =dot(thinFilmConductorF0, vec3(0.3333));float tf_dirc_avg=dot(thinFilmConductorDir,vec3(0.3333));vec3 thinFilmConductorRaw=thinFilmConductorDir*(tf_f0c_avg/max(tf_dirc_avg,1e-5));
#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR) && defined(ENVIRONMENTBRDF)
vec3 tf_b=getF82B(baseConductorReflectance.coloredF0,baseConductorReflectance.coloredF90);float tf_brdf_z=baseGeoInfo.environmentBrdf.z/BRDF_Z_SCALE;vec3 tf_E_conductor=(vec3(1.0)-thinFilmConductorRaw)*vec3(tf_brdf_x)+thinFilmConductorRaw*vec3(tf_E_ss)-tf_b*vec3(tf_brdf_z);vec3 tf_F_avg_conductor=thinFilmConductorRaw+(vec3(1.0)-thinFilmConductorRaw)/21.0-tf_b/126.0;
#else
vec3 tf_E_conductor=(vec3(1.0)-thinFilmConductorRaw)*vec3(tf_brdf_x)+thinFilmConductorRaw*vec3(tf_E_ss);vec3 tf_F_avg_conductor=thinFilmConductorRaw+(vec3(1.0)-thinFilmConductorRaw)/21.0;
#endif
vec3 tf_ECF_conductor=vec3(1.0)+tf_F_avg_conductor*(vec3(1.0)/vec3(tf_E_ss)-vec3(1.0));vec3 thinFilmConductorFresnel=specular_weight*clamp(tf_E_conductor*tf_ECF_conductor,vec3(0.0),vec3(1.0));conductorIblFresnel=mix(conductorIblFresnel,thinFilmConductorFresnel,thin_film_weight*thin_film_ior_scale);
#endif
vec3 slab_diffuse_ibl=vec3(0.,0.,0.);vec3 slab_glossy_ibl=vec3(0.,0.,0.);vec3 slab_metal_ibl=vec3(0.,0.,0.);vec3 slab_coat_ibl=vec3(0.,0.,0.);slab_diffuse_ibl=baseDiffuseEnvironmentLight*vLightingIntensity.z;
#ifdef AMBIENT_OCCLUSION
specular_ambient_occlusion=compute_specular_occlusion(baseGeoInfo.NdotV,base_metalness,ambient_occlusion.x,specular_roughness);
#endif
slab_glossy_ibl=baseSpecularEnvironmentLight*vLightingIntensity.z;slab_metal_ibl=baseSpecularEnvironmentLight*conductorIblFresnel*vLightingIntensity.z;if (coat_weight>0.0) {slab_coat_ibl=coatEnvironmentLight*vLightingIntensity.z;
#ifdef AMBIENT_OCCLUSION
coat_specular_ambient_occlusion=compute_specular_occlusion(coatGeoInfo.NdotV,0.0,ambient_occlusion.x,coat_roughness);
#endif
}
#if defined(FUZZ) && defined(FUZZENVIRONMENTBRDF)
vec3 slab_fuzz_ibl=fuzzEnvironmentLight*vLightingIntensity.z;
#endif
vec3 slab_translucent_base_ibl=vec3(0.0);vec3 slab_subsurface_ibl=vec3(0.,0.,0.);
#ifdef REFRACTED_ENVIRONMENT
#ifdef ANISOTROPIC_BASE
vec3 forwardScatteredEnvironmentLight=sampleRadianceAnisotropic(transmission_roughness_alpha,vReflectionMicrosurfaceInfos.rgb,vReflectionInfos
,baseGeoInfo
#ifdef GEOMETRY_THIN_WALLED
,viewDirectionW
#else
,normalW
#endif
,viewDirectionW
,vPositionW
,noise
,true 
#ifdef GEOMETRY_THIN_WALLED
,1.05 
#else
,specular_ior 
#endif
,reflectionSampler
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
);
#else
vec3 forwardScatteredEnvironmentLight=vec3(0.,0.,0.);
#ifdef DISPERSION
for (int i=0; i<3; i++) {vec3 iblRefractionCoords=refractedViewVectors[i];
#else
vec3 iblRefractionCoords=refractedViewVector;
#endif
#ifdef REFRACTED_ENVIRONMENT_OPPOSITEZ
iblRefractionCoords.z*=-1.0;
#endif
#ifdef REFRACTED_ENVIRONMENT_LOCAL_CUBE
iblRefractionCoords=parallaxCorrectNormal(vPositionW,refractedViewVector,refractionSize,refractionPosition);
#endif
iblRefractionCoords=vec3(reflectionMatrix*vec4(iblRefractionCoords,0));
#ifdef DISPERSION
forwardScatteredEnvironmentLight[i]=sampleRadiance(transmission_roughness_alpha,vReflectionMicrosurfaceInfos.rgb,vReflectionInfos
,baseGeoInfo
,reflectionSampler
,iblRefractionCoords
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
)[i];
#else
forwardScatteredEnvironmentLight=sampleRadiance(transmission_roughness_alpha,vReflectionMicrosurfaceInfos.rgb,vReflectionInfos
,baseGeoInfo
,reflectionSampler
,iblRefractionCoords
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
);
#endif
#ifdef DISPERSION
}
#endif
#endif
#ifdef REFRACTED_BACKGROUND
#ifdef GEOMETRY_THIN_WALLED
forwardScatteredEnvironmentLight=mix(slab_translucent_background.rgb,forwardScatteredEnvironmentLight.rgb,0.2*transmission_roughness_alpha);
#else
forwardScatteredEnvironmentLight=max(slab_translucent_background.rgb,mix(slab_translucent_background.rgb,forwardScatteredEnvironmentLight,transmission_roughness_alpha));
#endif
#endif
#ifdef SCATTERING
#ifdef GEOMETRY_THIN_WALLED
vec3 scatterVector=normalW;
#else
#if defined(USEIRRADIANCEMAP) && defined(USE_IRRADIANCE_DOMINANT_DIRECTION)
vec3 scatterVector=mix(vReflectionDominantDirection,normalW,max3(iso_scatter_density));
#else
vec3 scatterVector=normalW;
#endif
scatterVector=mix(viewDirectionW,scatterVector,back_to_iso_scattering_blend);
#endif
#if defined(USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && !defined(GEOMETRY_THIN_WALLED)
vec3 scatteredEnvironmentLight=scattered_light_from_irradiance_texture;
#else
vec3 scatteredEnvironmentLight=sampleIrradiance(
scatterVector
#if defined(NORMAL) && defined(USESPHERICALINVERTEX)
,vEnvironmentIrradiance
#endif
#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defined(USEIRRADIANCEMAP) && defined(REFLECTIONMAP_3D))
,reflectionMatrix
#endif
#ifdef USEIRRADIANCEMAP
,irradianceSampler
#ifdef USE_IRRADIANCE_DOMINANT_DIRECTION
,vReflectionDominantDirection
#endif
#endif
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#ifdef IBL_CDF_FILTERING
,icdfSampler
#endif
#endif
,vReflectionInfos
,viewDirectionW
#if defined(GEOMETRY_THIN_WALLED)
,base_diffuse_roughness
,subsurface_color.rgb
#else
,1.0
,volumeParams.multi_scatter_color
#endif
);
#endif
#ifdef GEOMETRY_THIN_WALLED
vec3 forward_scattered_light=forwardScatteredEnvironmentLight*transmission_tint*volumeParams.multi_scatter_color;vec3 back_scattered_light=scatteredEnvironmentLight*volumeParams.multi_scatter_color;slab_translucent_base_ibl=mix(back_scattered_light,forward_scattered_light,0.5+0.5*volumeParams.anisotropy);
#else
vec3 forward_scattered_light=forwardScatteredEnvironmentLight*volume_absorption;vec3 back_scattered_light=mix(forward_scattered_light,scatteredEnvironmentLight*backscatter_color,iso_scatter_density);vec3 iso_scattered_light=mix(forward_scattered_light,scatteredEnvironmentLight*volumeParams.multi_scatter_color,iso_scatter_density);slab_translucent_base_ibl=mix(back_scattered_light,iso_scattered_light,back_to_iso_scattering_blend);slab_translucent_base_ibl=mix(slab_translucent_base_ibl,forward_scattered_light,iso_to_forward_scattering_blend)*transmission_tint;
#endif
#else
slab_translucent_base_ibl+=forwardScatteredEnvironmentLight*transmission_tint*volume_absorption;
#endif
#endif
#define CUSTOM_FRAGMENT_BEFORE_IBLLAYERCOMPOSITION
slab_diffuse_ibl*=ambient_occlusion;slab_metal_ibl*=specular_ambient_occlusion;slab_glossy_ibl*=specular_ambient_occlusion;slab_coat_ibl*=coat_specular_ambient_occlusion;vec3 material_dielectric_base_ibl=mix(slab_diffuse_ibl*base_color.rgb,slab_translucent_base_ibl,surface_translucency_weight);vec3 material_dielectric_gloss_ibl=material_dielectric_base_ibl*(1.0-dielectricIblFresnel)+slab_glossy_ibl*dielectricIblColoredFresnel;vec3 material_base_substrate_ibl=mix(material_dielectric_gloss_ibl,slab_metal_ibl,base_metalness);vec3 material_coated_base_ibl=layer(material_base_substrate_ibl,slab_coat_ibl,coatIblFresnel,coatAbsorption,vec3(1.0));
#if defined(FUZZ) && defined(FUZZENVIRONMENTBRDF)
slab_fuzz_ibl*=min(vec3(specular_ambient_occlusion),ambient_occlusion);material_surface_ibl=layer(material_coated_base_ibl,slab_fuzz_ibl,fuzzIblFresnel*fuzz_weight,vec3(1.0),fuzz_color);
#else
material_surface_ibl=material_coated_base_ibl;
#endif
#elif defined(REFRACTED_BACKGROUND)
vec3 black=vec3(0.0);vec3 slab_translucent_base_ibl=vec3(0.0);
#ifdef GEOMETRY_THIN_WALLED
#ifdef SCATTERING
vec3 forward_scattered_light=slab_translucent_background.rgb*transmission_tint*volumeParams.multi_scatter_color;slab_translucent_base_ibl=mix(black,forward_scattered_light,0.5+0.5*volumeParams.anisotropy);
#else
slab_translucent_base_ibl=slab_translucent_background.rgb*transmission_tint;
#endif
#else
#ifdef SCATTERING
vec3 forward_scattered_light=slab_translucent_background.rgb*volume_absorption;vec3 iso_scattered_light=(1.0-iso_scatter_density)*forward_scattered_light;slab_translucent_base_ibl=mix(black,iso_scattered_light,back_to_iso_scattering_blend);slab_translucent_base_ibl=mix(slab_translucent_base_ibl,forward_scattered_light,iso_to_forward_scattering_blend)*transmission_tint;
#else
slab_translucent_base_ibl=slab_translucent_background.rgb*volume_absorption*transmission_tint;
#endif
#endif
vec3 material_dielectric_base_ibl=mix(black,slab_translucent_base_ibl.rgb,surface_translucency_weight);vec3 material_dielectric_gloss_ibl=material_dielectric_base_ibl*(baseGeoInfo.NdotV);vec3 material_base_substrate_ibl=mix(material_dielectric_gloss_ibl,black,base_metalness);vec3 material_coated_base_ibl=layer(material_base_substrate_ibl,black,coatIblFresnel,coatAbsorption,vec3(1.0));material_surface_ibl=material_coated_base_ibl;
#endif
`;O.IncludesShadersStore[dc]||(O.IncludesShadersStore[dc]=fc);var pc={name:dc,shader:fc},mc=`openpbrDirectLightingInit`,hc=`#ifdef LIGHT{X}
preLightingInfo preInfo{X};preLightingInfo preInfoCoat{X};vec4 lightColor{X}=light{X}.vLightDiffuse;float shadow{X}=1.;
#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})
#else
#define CUSTOM_LIGHT{X}_COLOR 
#ifdef SPOTLIGHT{X}
preInfo{X}=computePointAndSpotPreLightingInfo(light{X}.vLightData,viewDirectionW,normalW,vPositionW);preInfoCoat{X}=computePointAndSpotPreLightingInfo(light{X}.vLightData,viewDirectionW,coatNormalW,vPositionW);
#elif defined(POINTLIGHT{X})
preInfo{X}=computePointAndSpotPreLightingInfo(light{X}.vLightData,viewDirectionW,normalW,vPositionW);preInfoCoat{X}=computePointAndSpotPreLightingInfo(light{X}.vLightData,viewDirectionW,coatNormalW,vPositionW);
#elif defined(HEMILIGHT{X})
preInfo{X}=computeHemisphericPreLightingInfo(light{X}.vLightData,viewDirectionW,normalW);preInfoCoat{X}=computeHemisphericPreLightingInfo(light{X}.vLightData,viewDirectionW,coatNormalW);
#elif defined(DIRLIGHT{X})
preInfo{X}=computeDirectionalPreLightingInfo(light{X}.vLightData,viewDirectionW,normalW);preInfoCoat{X}=computeDirectionalPreLightingInfo(light{X}.vLightData,viewDirectionW,coatNormalW);
#elif defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
preInfo{X}=computeAreaPreLightingInfo(areaLightsLTC1Sampler,areaLightsLTC2Sampler,viewDirectionW,normalW,vPositionW,light{X}.vLightData,light{X}.vLightWidth.xyz,light{X}.vLightHeight.xyz,specular_roughness);preInfoCoat{X}=computeAreaPreLightingInfo(areaLightsLTC1Sampler,areaLightsLTC2Sampler,viewDirectionW,coatNormalW,vPositionW,light{X}.vLightData,light{X}.vLightWidth.xyz,light{X}.vLightHeight.xyz,coat_roughness);
#endif
preInfo{X}.NdotV=baseGeoInfo.NdotV;preInfoCoat{X}.NdotV=coatGeoInfo.NdotV;
#ifdef SPOTLIGHT{X}
#ifdef LIGHT_FALLOFF_GLTF{X}
preInfo{X}.attenuation=computeDistanceLightFalloff_GLTF(preInfo{X}.lightDistanceSquared,light{X}.vLightFalloff.y);
#ifdef IESLIGHTTEXTURE{X}
preInfo{X}.attenuation*=computeDirectionalLightFalloff_IES(light{X}.vLightDirection.xyz,preInfo{X}.L,iesLightTexture{X});
#else
preInfo{X}.attenuation*=computeDirectionalLightFalloff_GLTF(light{X}.vLightDirection.xyz,preInfo{X}.L,light{X}.vLightFalloff.z,light{X}.vLightFalloff.w);
#endif
#elif defined(LIGHT_FALLOFF_PHYSICAL{X})
preInfo{X}.attenuation=computeDistanceLightFalloff_Physical(preInfo{X}.lightDistanceSquared);
#ifdef IESLIGHTTEXTURE{X}
preInfo{X}.attenuation*=computeDirectionalLightFalloff_IES(light{X}.vLightDirection.xyz,preInfo{X}.L,iesLightTexture{X});
#else
preInfo{X}.attenuation*=computeDirectionalLightFalloff_Physical(light{X}.vLightDirection.xyz,preInfo{X}.L,light{X}.vLightDirection.w);
#endif
#elif defined(LIGHT_FALLOFF_STANDARD{X})
preInfo{X}.attenuation=computeDistanceLightFalloff_Standard(preInfo{X}.lightOffset,light{X}.vLightFalloff.x);
#ifdef IESLIGHTTEXTURE{X}
preInfo{X}.attenuation*=computeDirectionalLightFalloff_IES(light{X}.vLightDirection.xyz,preInfo{X}.L,iesLightTexture{X});
#else
preInfo{X}.attenuation*=computeDirectionalLightFalloff_Standard(light{X}.vLightDirection.xyz,preInfo{X}.L,light{X}.vLightDirection.w,light{X}.vLightData.w);
#endif
#else
preInfo{X}.attenuation=computeDistanceLightFalloff(preInfo{X}.lightOffset,preInfo{X}.lightDistanceSquared,light{X}.vLightFalloff.x,light{X}.vLightFalloff.y);
#ifdef IESLIGHTTEXTURE{X}
preInfo{X}.attenuation*=computeDirectionalLightFalloff_IES(light{X}.vLightDirection.xyz,preInfo{X}.L,iesLightTexture{X});
#else
preInfo{X}.attenuation*=computeDirectionalLightFalloff(light{X}.vLightDirection.xyz,preInfo{X}.L,light{X}.vLightDirection.w,light{X}.vLightData.w,light{X}.vLightFalloff.z,light{X}.vLightFalloff.w);
#endif
#endif
#elif defined(POINTLIGHT{X})
#ifdef LIGHT_FALLOFF_GLTF{X}
preInfo{X}.attenuation=computeDistanceLightFalloff_GLTF(preInfo{X}.lightDistanceSquared,light{X}.vLightFalloff.y);
#elif defined(LIGHT_FALLOFF_PHYSICAL{X})
preInfo{X}.attenuation=computeDistanceLightFalloff_Physical(preInfo{X}.lightDistanceSquared);
#elif defined(LIGHT_FALLOFF_STANDARD{X})
preInfo{X}.attenuation=computeDistanceLightFalloff_Standard(preInfo{X}.lightOffset,light{X}.vLightFalloff.x);
#else
preInfo{X}.attenuation=computeDistanceLightFalloff(preInfo{X}.lightOffset,preInfo{X}.lightDistanceSquared,light{X}.vLightFalloff.x,light{X}.vLightFalloff.y);
#endif
#else
preInfo{X}.attenuation=1.0;
#endif
preInfoCoat{X}.attenuation=preInfo{X}.attenuation;
#if defined(HEMILIGHT{X})
preInfo{X}.roughness=specular_roughness;preInfoCoat{X}.roughness=coat_roughness;
#elif defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
preInfo{X}.roughness=specular_roughness;preInfoCoat{X}.roughness=coat_roughness;
#else
preInfo{X}.roughness=adjustRoughnessFromLightProperties(specular_roughness,light{X}.vLightSpecular.a,preInfo{X}.lightDistance);preInfoCoat{X}.roughness=adjustRoughnessFromLightProperties(coat_roughness,light{X}.vLightSpecular.a,preInfoCoat{X}.lightDistance);
#endif
preInfo{X}.diffuseRoughness=base_diffuse_roughness;preInfo{X}.surfaceAlbedo=base_color.rgb;
#endif
#endif
`;O.IncludesShadersStore[mc]||(O.IncludesShadersStore[mc]=hc);var gc={name:mc,shader:hc},_c=`openpbrDirectLightingShadow`,el=`#ifdef LIGHT{X}
#ifdef SHADOW{X}
#ifdef SHADOWCSM{X}
for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++)
{
#ifdef SHADOWCSM_RIGHTHANDED{X}
diff{X}=viewFrustumZ{X}[i]+vPositionFromCamera{X}.z;
#else
diff{X}=viewFrustumZ{X}[i]-vPositionFromCamera{X}.z;
#endif
if (diff{X}>=0.) {index{X}=i;break;}}
#ifdef SHADOWCSMUSESHADOWMAXZ{X}
if (index{X}>=0)
#endif
{
#if defined(SHADOWPCF{X})
#if defined(SHADOWLOWQUALITY{X})
shadow{X}=computeShadowWithCSMPCF1(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#elif defined(SHADOWMEDIUMQUALITY{X})
shadow{X}=computeShadowWithCSMPCF3(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#else
shadow{X}=computeShadowWithCSMPCF5(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPCSS{X})
#if defined(SHADOWLOWQUALITY{X})
shadow{X}=computeShadowWithCSMPCSS16(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#elif defined(SHADOWMEDIUMQUALITY{X})
shadow{X}=computeShadowWithCSMPCSS32(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#else
shadow{X}=computeShadowWithCSMPCSS64(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#endif
#else
shadow{X}=computeShadowCSM(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#ifdef SHADOWCSMDEBUG{X}
shadowDebug{X}=vec3(shadow{X})*vCascadeColorsMultiplier{X}[index{X}];
#endif
#ifndef SHADOWCSMNOBLEND{X}
float frustumLength=frustumLengths{X}[index{X}];float diffRatio=clamp(diff{X}/frustumLength,0.,1.)*cascadeBlendFactor{X};if (index{X}<(SHADOWCSMNUM_CASCADES{X}-1) && diffRatio<1.)
{index{X}+=1;float nextShadow=0.;
#if defined(SHADOWPCF{X})
#if defined(SHADOWLOWQUALITY{X})
nextShadow=computeShadowWithCSMPCF1(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#elif defined(SHADOWMEDIUMQUALITY{X})
nextShadow=computeShadowWithCSMPCF3(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#else
nextShadow=computeShadowWithCSMPCF5(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPCSS{X})
#if defined(SHADOWLOWQUALITY{X})
nextShadow=computeShadowWithCSMPCSS16(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#elif defined(SHADOWMEDIUMQUALITY{X})
nextShadow=computeShadowWithCSMPCSS32(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#else
nextShadow=computeShadowWithCSMPCSS64(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#endif
#else
nextShadow=computeShadowCSM(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
shadow{X}=mix(nextShadow,shadow{X},diffRatio);
#ifdef SHADOWCSMDEBUG{X}
shadowDebug{X}=mix(vec3(nextShadow)*vCascadeColorsMultiplier{X}[index{X}],shadowDebug{X},diffRatio);
#endif
}
#endif
}
#elif defined(SHADOWCLOSEESM{X})
#if defined(SHADOWCUBE{X})
shadow{X}=computeShadowWithCloseESMCube(vPositionW,light{X}.vLightData.xyz,shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.z,light{X}.depthValues);
#else
shadow{X}=computeShadowWithCloseESM(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.z,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWESM{X})
#if defined(SHADOWCUBE{X})
shadow{X}=computeShadowWithESMCube(vPositionW,light{X}.vLightData.xyz,shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.z,light{X}.depthValues);
#else
shadow{X}=computeShadowWithESM(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.z,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPOISSON{X})
#if defined(SHADOWCUBE{X})
shadow{X}=computeShadowWithPoissonSamplingCube(vPositionW,light{X}.vLightData.xyz,shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.x,light{X}.depthValues);
#else
shadow{X}=computeShadowWithPoissonSampling(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPCF{X})
#if defined(SHADOWLOWQUALITY{X})
shadow{X}=computeShadowWithPCF1(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#elif defined(SHADOWMEDIUMQUALITY{X})
shadow{X}=computeShadowWithPCF3(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#else
shadow{X}=computeShadowWithPCF5(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPCSS{X})
#if defined(SHADOWLOWQUALITY{X})
shadow{X}=computeShadowWithPCSS16(vPositionFromLight{X},vDepthMetric{X},depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#elif defined(SHADOWMEDIUMQUALITY{X})
shadow{X}=computeShadowWithPCSS32(vPositionFromLight{X},vDepthMetric{X},depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#else
shadow{X}=computeShadowWithPCSS64(vPositionFromLight{X},vDepthMetric{X},depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#else
#if defined(SHADOWCUBE{X})
shadow{X}=computeShadowCube(vPositionW,light{X}.vLightData.xyz,shadowTexture{X},light{X}.shadowsInfo.x,light{X}.depthValues);
#else
shadow{X}=computeShadow(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#endif
#ifdef SHADOWONLY
#ifndef SHADOWINUSE
#define SHADOWINUSE
#endif
globalShadow+=shadow{X};shadowLightCount+=1.0;
#endif
#else
shadow{X}=1.;
#endif
aggShadow+=shadow{X};
#endif
`;O.IncludesShadersStore[_c]||(O.IncludesShadersStore[_c]=el);var tl={name:_c,shader:el},nl=`openpbrDirectLighting`,rl=`#ifdef LIGHT{X}
{
#if defined(SHADOW{X}) && defined(SHADOWCSMDEBUG{X})
vec3 lightShadow=index{X}>=0 ? shadowDebug{X} : vec3(shadow{X});
#else
vec3 lightShadow=vec3(shadow{X});
#endif
vec3 shadowedLightColor=lightColor{X}.rgb*lightShadow;vec3 shadowedLightSpecular=light{X}.vLightSpecular.rgb*lightShadow;vec3 slab_diffuse=vec3(0.,0.,0.);vec3 slab_translucent=vec3(0.,0.,0.);vec3 slab_glossy=vec3(0.,0.,0.);float specularFresnel=0.0;vec3 specularColoredFresnel=vec3(0.,0.,0.);vec3 slab_metal=vec3(0.,0.,0.);vec3 slab_coat=vec3(0.,0.,0.);float coatFresnel=0.0;vec3 slab_fuzz=vec3(0.,0.,0.);float fuzzFresnel=0.0;
#ifdef HEMILIGHT{X}
slab_diffuse=computeHemisphericDiffuseLighting(preInfo{X},shadowedLightColor,light{X}.vLightGround);
#elif defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
slab_diffuse=computeAreaDiffuseLighting(preInfo{X},shadowedLightColor);
#else
slab_diffuse=computeDiffuseLighting(preInfo{X},shadowedLightColor);
#endif
#ifdef PROJECTEDLIGHTTEXTURE{X}
slab_diffuse*=computeProjectionTextureDiffuseLighting(projectionLightTexture{X},textureProjectionMatrix{X},vPositionW);
#endif
#ifdef FUZZ
float fuzzNdotH=max(dot(fuzzNormalW,preInfo{X}.H),0.0);vec3 fuzzBrdf=getFuzzBRDFLookup(fuzzNdotH,sqrt(fuzz_roughness));
#endif
#ifdef THIN_FILM
float thin_film_desaturation_scale=(thin_film_ior-1.0)*sqrt(thin_film_thickness*0.001);
#endif
#if defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
slab_glossy=computeOpenPBRAreaSpecularLighting(
preInfo{X},
shadowedLightSpecular,
baseDielectricReflectance.coloredF0,
baseDielectricReflectance.coloredF90
);specularFresnel=computeOpenPBRAreaFresnel(preInfo{X},baseDielectricReflectance.F0,baseDielectricReflectance.F90);
#else
{
#ifdef ANISOTROPIC_BASE
slab_glossy=computeAnisotropicSpecularLighting(preInfo{X},viewDirectionW,normalW,
baseGeoInfo.anisotropicTangent,baseGeoInfo.anisotropicBitangent,baseGeoInfo.anisotropy,
0.0,shadowedLightColor);
#else
slab_glossy=computeSpecularLighting(preInfo{X},normalW,vec3(1.0),vec3(1.0),specular_roughness,shadowedLightColor);
#endif
specularFresnel=fresnelSchlickGGX(preInfo{X}.VdotH,baseDielectricReflectance.F0,baseDielectricReflectance.F90);specularColoredFresnel=specularFresnel*specular_color;
#ifdef THIN_FILM
vec3 thinFilmDielectricFresnel=evalIridescence(thin_film_outside_ior,thin_film_ior,preInfo{X}.VdotH,thin_film_thickness,vec3(baseDielectricReflectance.F0));thinFilmDielectricFresnel=mix(thinFilmDielectricFresnel,vec3(dot(thinFilmDielectricFresnel,vec3(0.3333))),thin_film_desaturation_scale);specularColoredFresnel=mix(specularColoredFresnel,thinFilmDielectricFresnel*specular_color,thin_film_weight*thin_film_ior_scale);
#endif
}
#endif
#ifdef REFRACTED_LIGHTS
vec3 forwardScatteredLight=vec3(0.0);
#if AREALIGHT{X}
#else
{preLightingInfo preInfoTrans=preInfo{X};
#ifdef SCATTERING
preInfoTrans.roughness=sqrt(sqrt(max(transmission_roughness_alpha,0.05)));
#else
preInfoTrans.roughness=transmission_roughness;
#endif
if (preInfoTrans.NdotLUnclamped<=0.0) {specularFresnel=0.0;specularColoredFresnel=specularFresnel*specular_color;}
#ifdef GEOMETRY_THIN_WALLED
vec3 refractNormalW=viewDirectionW;
#else
vec3 refractNormalW=normalW;
#endif
preInfoTrans.NdotL=0.5*max(dot(-refractNormalW,preInfoTrans.L),0.0)+0.5;
#if defined(DISPERSION) && !defined(GEOMETRY_THIN_WALLED)
float diff=min(dispersion_iors[2]-dispersion_iors[0],max(dispersion_iors[0]-1.0,1.0));dispersion_iors[2]+=diff;dispersion_iors[0]-=diff;for (int i=0; i<3; i++) {float eta=1.0/dispersion_iors[i];
#elif defined(GEOMETRY_THIN_WALLED)
float eta=1.0;
#else
float eta=1.0/specular_ior;
#endif
preInfoTrans.H=preInfoTrans.L+min(eta,0.95)*viewDirectionW;float len2=dot(preInfoTrans.H,preInfoTrans.H);if (len2<1e-6) {preInfoTrans.H=preInfoTrans.L;} else {preInfoTrans.H=preInfoTrans.H*inversesqrt(len2);}
#ifdef ANISOTROPIC_BASE
preInfoTrans.H=-preInfoTrans.H;
#endif
preInfoTrans.VdotH=dot(viewDirectionW,preInfoTrans.H);
#if defined(DISPERSION) && !defined(GEOMETRY_THIN_WALLED)
forwardScatteredLight[i]+=
#else
forwardScatteredLight+=
#endif
#if defined(ANISOTROPIC_BASE)
computeAnisotropicSpecularLighting(preInfoTrans,viewDirectionW,refractNormalW,
baseGeoInfo.anisotropicTangent,baseGeoInfo.anisotropicBitangent,baseGeoInfo.anisotropy,
transmission_roughness_alpha,shadowedLightColor
#else
computeSpecularLighting(preInfoTrans,-refractNormalW,vec3(1.0),vec3(1.0),transmission_roughness_alpha,shadowedLightColor
#endif
#if defined(DISPERSION) && !defined(GEOMETRY_THIN_WALLED)
)[i];}
#else
);
#endif
#if !defined(GEOMETRY_THIN_WALLED)
forwardScatteredLight=mix(forwardScatteredLight,0.25*preInfoTrans.attenuation*shadowedLightColor,clamp(1.0-pow(baseGeoInfo.NdotV,transmission_roughness_alpha),0.0,1.0));
#endif
#ifdef REFRACTED_BACKGROUND
#ifdef GEOMETRY_THIN_WALLED
forwardScatteredLight=mix(vec3(0.0),forwardScatteredLight.rgb,0.2*transmission_roughness_alpha);
#else
forwardScatteredLight=max(vec3(0.0),mix(vec3(0.0),forwardScatteredLight,transmission_roughness_alpha));
#endif
#endif
#ifdef SCATTERING
#if !defined(USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) || defined(USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER)
preInfoTrans.roughness=1.0;vec3 diffused_forward_scattered_light=computeSpecularLighting(preInfoTrans,normalW,vec3(1.0),vec3(1.0),1.0,shadowedLightColor)*volume_absorption;
#endif
#ifdef GEOMETRY_THIN_WALLED
vec3 forward_scattered_light=forwardScatteredLight*transmission_tint*volumeParams.multi_scatter_color;vec3 back_scattered_light=slab_diffuse*volumeParams.multi_scatter_color;slab_translucent=mix(back_scattered_light,forward_scattered_light,0.5+0.5*volumeParams.anisotropy);
#else
vec3 back_scattered_normal=normalize(normalW+viewDirectionW);preInfoTrans.NdotL=max(dot(back_scattered_normal,preInfoTrans.L),0.0);preInfoTrans.NdotV=dot(back_scattered_normal,viewDirectionW);preInfoTrans.H=normalize(viewDirectionW+preInfoTrans.L);preInfoTrans.VdotH=clamp(dot(viewDirectionW,preInfoTrans.H),0.0,1.0);preInfoTrans.roughness=0.2;vec3 back_scattered_light=computeSpecularLighting(preInfoTrans,viewDirectionW,vec3(1.0),vec3(0.08),0.0,shadowedLightColor);vec3 forward_scattered_light=(forwardScatteredLight*volume_absorption);vec3 iso_scattered_light=slab_diffuse;vec3 back_scattering=mix(forward_scattered_light,forward_scattered_light+back_scattered_light*backscatter_color,iso_scatter_density);
#if defined(USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && !defined(USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER)
vec3 iso_scattering=mix(forward_scattered_light,scattered_light_from_irradiance_texture*volumeParams.multi_scatter_color,iso_scatter_density);
#else
vec3 iso_scattering=mix(forward_scattered_light,(diffused_forward_scattered_light+iso_scattered_light)*volumeParams.multi_scatter_color,iso_scatter_density);
#endif
slab_translucent=mix(back_scattering,iso_scattering,back_to_iso_scattering_blend);slab_translucent=mix(slab_translucent,forward_scattered_light,iso_to_forward_scattering_blend)*transmission_tint;
#endif
#else
slab_translucent=forwardScatteredLight*transmission_tint*volume_absorption;
#endif
}
#endif
#endif
#if defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
#if CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR
slab_metal=computeOpenPBRAreaConductorSpecularLighting(
preInfo{X},
shadowedLightSpecular,
baseConductorReflectance.coloredF0,
baseConductorReflectance.coloredF90
);
#else
slab_metal=computeOpenPBRAreaSpecularLighting(
preInfo{X},
shadowedLightSpecular,
baseConductorReflectance.coloredF0,
baseConductorReflectance.coloredF90
);
#endif
#else
{
#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)
vec3 coloredFresnel=getF82Specular(preInfo{X}.VdotH,baseConductorReflectance.coloredF0,baseConductorReflectance.coloredF90,specular_roughness);
#else
vec3 coloredFresnel=fresnelSchlickGGX(preInfo{X}.VdotH,baseConductorReflectance.coloredF0,baseConductorReflectance.coloredF90);
#endif
#ifdef THIN_FILM
float thinFilmConductorAngle=max(preInfo{X}.VdotH,specular_roughness);vec3 thinFilmConductorFresnel=evalIridescence(thin_film_outside_ior,thin_film_ior,thinFilmConductorAngle,thin_film_thickness,baseConductorReflectance.coloredF0);thinFilmConductorFresnel=mix(thinFilmConductorFresnel,vec3(dot(thinFilmConductorFresnel,vec3(0.3333))),thin_film_desaturation_scale);coloredFresnel=mix(coloredFresnel,specular_weight*thinFilmConductorFresnel,thin_film_weight*thin_film_ior_scale);
#endif
#ifdef ANISOTROPIC_BASE
slab_metal=computeAnisotropicSpecularLighting(preInfo{X},viewDirectionW,normalW,baseGeoInfo.anisotropicTangent,baseGeoInfo.anisotropicBitangent,baseGeoInfo.anisotropy,0.0,shadowedLightColor);
#else
slab_metal=computeSpecularLighting(preInfo{X},normalW,vec3(1.0),coloredFresnel,specular_roughness,shadowedLightColor);
#endif
}
#endif
#if defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
slab_coat=computeOpenPBRAreaSpecularLighting(
preInfoCoat{X},
shadowedLightSpecular,
vec3(coatReflectance.F0),
vec3(coatReflectance.F90)
);
#else
{
#ifdef ANISOTROPIC_COAT
slab_coat=computeAnisotropicSpecularLighting(preInfoCoat{X},viewDirectionW,coatNormalW,
coatGeoInfo.anisotropicTangent,coatGeoInfo.anisotropicBitangent,coatGeoInfo.anisotropy,
0.0,shadowedLightColor);
#else
slab_coat=computeSpecularLighting(preInfoCoat{X},coatNormalW,vec3(coatReflectance.F0),vec3(1.0),coat_roughness,shadowedLightColor);
#endif
float NdotH=max(dot(coatNormalW,preInfoCoat{X}.H),0.0);coatFresnel=fresnelSchlickGGX(NdotH,coatReflectance.F0,coatReflectance.F90);}
#endif
vec3 coatAbsorption=vec3(1.0);if (coat_weight>0.0) {float cosTheta_view=max(preInfoCoat{X}.NdotV,0.001);float cosTheta_light=max(preInfoCoat{X}.NdotL,0.001);float fresnel_view=coatReflectance.F0+(1.0-coatReflectance.F0)*pow(1.0-cosTheta_view,5.0);float fresnel_light=coatReflectance.F0+(1.0-coatReflectance.F0)*pow(1.0-cosTheta_light,5.0);float averageReflectance=(fresnel_view+fresnel_light)*0.5;float darkened_transmission=(1.0-averageReflectance)/(1.0+averageReflectance);darkened_transmission=mix(1.0,darkened_transmission,coat_darkening);float sin2=1.0-cosTheta_view*cosTheta_view;sin2=sin2/(coat_ior*coat_ior)*coat_weight;float cos_t=sqrt(1.0-sin2);float coatPathLength=1.0/cos_t;float effectivePathLength=coatPathLength*coat_weight;vec3 colored_transmission=pow(coat_color,vec3(effectivePathLength));coatAbsorption=colored_transmission*mix(1.0,darkened_transmission,coat_weight);}
#ifdef FUZZ
fuzzFresnel=fuzzBrdf.z;vec3 fuzzNormalW=mix(normalW,coatNormalW,coat_weight);float fuzzNdotV=max(dot(fuzzNormalW,viewDirectionW.xyz),0.0);float fuzzNdotL=max(dot(fuzzNormalW,preInfo{X}.L),0.0);slab_fuzz=shadowedLightColor*preInfo{X}.attenuation*evalFuzz(preInfo{X}.L,fuzzNdotL,fuzzNdotV,fuzzTangent,fuzzBitangent,fuzzBrdf);
#else
vec3 fuzz_color=vec3(0.0);
#endif
#ifdef PREPASS_IRRADIANCE
total_direct_diffuse+=slab_diffuse;
#endif
vec3 material_dielectric_base=mix(slab_diffuse*base_color.rgb,slab_translucent,surface_translucency_weight);
#if defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
vec3 material_dielectric_gloss=material_dielectric_base*(1.0-specularFresnel)+slab_glossy;
#else
vec3 material_dielectric_gloss=material_dielectric_base*(1.0-specularFresnel)+slab_glossy*specularColoredFresnel;
#endif
vec3 material_base_substrate=mix(material_dielectric_gloss,slab_metal,base_metalness);vec3 material_coated_base=layer(material_base_substrate,slab_coat,coatFresnel,coatAbsorption,vec3(1.0));material_surface_direct+=layer(material_coated_base,slab_fuzz,fuzzFresnel*fuzz_weight,vec3(1.0),fuzz_color);}
#endif
`;O.IncludesShadersStore[nl]||(O.IncludesShadersStore[nl]=rl);var il={name:nl,shader:rl},al=`openpbrBlockPrePass`,ol=`#if SCENE_MRT_COUNT>0
#ifdef ALPHATEST
float writeGeometryInfo=1.0;
#else
float writeGeometryInfo=finalColor.a>ALPHATESTVALUE ? 1.0 : 0.0;
#endif
#ifdef PREPASS_POSITION
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_INDEX,vec4(vPositionW,writeGeometryInfo));
#endif
#ifdef PREPASS_OBJECT_ID
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_OBJECT_ID_INDEX,encodeObjectId(objectId)*writeGeometryInfo);
#endif
#ifdef PREPASS_MESH_BLEND_TAG
meshBlendTagOutput=writeGeometryInfo>0.0 ? uvec4(uint(meshBlendTag),0u,0u,0u) : uvec4(0u);
#endif
#ifdef PREPASS_LOCAL_POSITION
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_LOCAL_POSITION_INDEX,vec4(vPosition,writeGeometryInfo));
#endif
#if defined(PREPASS_VELOCITY)
vec2 a=(vCurrentPosition.xy/vCurrentPosition.w)*0.5+0.5;vec2 b=(vPreviousPosition.xy/vPreviousPosition.w)*0.5+0.5;vec2 velocity=abs(a-b);velocity=vec2(pow(velocity.x,1.0/3.0),pow(velocity.y,1.0/3.0))*sign(a-b)*0.5+0.5;WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_VELOCITY_INDEX,vec4(velocity,0.0,writeGeometryInfo));
#elif defined(PREPASS_VELOCITY_LINEAR)
vec2 velocity=vec2(0.5)*((vPreviousPosition.xy/vPreviousPosition.w)-(vCurrentPosition.xy/vCurrentPosition.w));WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_VELOCITY_LINEAR_INDEX,vec4(velocity,0.0,writeGeometryInfo));
#endif
#ifdef PREPASS_ALBEDO
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_ALBEDO_INDEX,vec4(base_color,writeGeometryInfo));
#endif
#ifdef PREPASS_ALBEDO_SQRT
vec3 sqAlbedo=sqrt(base_color);
#endif
#ifdef PREPASS_IRRADIANCE
vec3 irradiance=total_direct_diffuse;
#ifndef UNLIT
#ifdef REFLECTION
irradiance+=slab_diffuse_ibl;
#endif
#endif
#ifdef SCATTERING
float scatter_mask=min(subsurface_weight+transmission_weight,1.0);
#else
float scatter_mask=0.0;
#endif
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_IRRADIANCE_INDEX,vec4(irradiance,writeGeometryInfo*scatter_mask));
#endif
#if defined(PREPASS_COLOR)
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,vec4(finalColor.rgb,finalColor.a));
#endif
#ifdef PREPASS_DEPTH
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_DEPTH_INDEX,vec4(vViewPos.z,0.0,0.0,writeGeometryInfo)); 
#endif
#ifdef PREPASS_SCREENSPACE_DEPTH
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_SCREENSPACE_DEPTH_INDEX,vec4(gl_FragCoord.z,0.0,0.0,writeGeometryInfo));
#endif
#ifdef PREPASS_NORMALIZED_VIEW_DEPTH
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_NORMALIZED_VIEW_DEPTH_INDEX,vec4(vNormViewDepth,0.0,0.0,writeGeometryInfo));
#endif
#ifdef PREPASS_NORMAL
#ifdef PREPASS_NORMAL_WORLDSPACE
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_NORMAL_INDEX,vec4(normalW,writeGeometryInfo));
#else
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_NORMAL_INDEX,vec4(normalize((view*vec4(normalW,0.0)).rgb),writeGeometryInfo));
#endif
#endif
#ifdef PREPASS_WORLD_NORMAL
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_WORLD_NORMAL_INDEX,vec4(normalW*0.5+0.5,writeGeometryInfo)); 
#endif
#ifdef PREPASS_ALBEDO_SQRT
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_ALBEDO_SQRT_INDEX,vec4(sqAlbedo,writeGeometryInfo)); 
#endif
#ifdef PREPASS_REFLECTIVITY
#ifndef UNLIT
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_REFLECTIVITY_INDEX,vec4(specularEnvironmentR0,microSurface)*writeGeometryInfo);
#else
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_REFLECTIVITY_INDEX,vec4( 0.0,0.0,0.0,1.0 )*writeGeometryInfo);
#endif
#endif
#endif
`;O.IncludesShadersStore[al]||(O.IncludesShadersStore[al]=ol);var sl={name:al,shader:ol},cl=e({openpbrPixelShader:()=>fl}),ll=`openpbrPixelShader`,ul=`#define OPENPBR_FRAGMENT_SHADER
#define CUSTOM_FRAGMENT_EXTENSION
#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA)
#extension GL_OES_standard_derivatives : enable
#endif
#ifdef LODBASEDMICROSFURACE
#extension GL_EXT_shader_texture_lod : enable
#endif
#define CUSTOM_FRAGMENT_BEGIN
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#include<prePassDeclaration>[SCENE_MRT_COUNT]
precision highp float;
#include<oitDeclaration>
#ifndef FROMLINEARSPACE
#define FROMLINEARSPACE
#endif
#include<__decl__openpbrFragment>
#include<pbrFragmentExtraDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<openpbrFragmentSamplersDeclaration>
#include<imageProcessingDeclaration>
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#include<textureRepetitionFunctions>
#include<helperFunctions>
#include<subSurfaceScatteringFunctions>
#include<importanceSampling>
#include<pbrHelperFunctions>
#include<imageProcessingFunctions>
#include<shadowsFragmentFunctions>
#include<harmonicsFunctions>
#include<pbrDirectLightingSetupFunctions>
#include<pbrDirectLightingFalloffFunctions>
#include<pbrBRDFFunctions>
#include<hdrFilteringFunctions>
#include<pbrDirectLightingFunctions>
#include<pbrIBLFunctions>
#include<openpbrNormalMapFragmentMainFunctions>
#include<openpbrNormalMapFragmentFunctions>
#ifdef REFLECTION
#include<reflectionFunction>
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
#include<openpbrDielectricReflectance>
#include<openpbrConductorReflectance>
#include<openpbrAmbientOcclusionFunctions>
#include<openpbrGeometryInfo>
#include<openpbrIblFunctions>
#include<openpbrVolumeFunctions>
vec3 layer(vec3 slab_bottom,vec3 slab_top,float lerp_factor,vec3 bottom_multiplier,vec3 top_multiplier) {return mix(slab_bottom*bottom_multiplier,slab_top*top_multiplier,lerp_factor);}
void main(void) {
#ifdef PREPASS_IRRADIANCE
vec3 total_direct_diffuse=vec3(0.0);
#endif
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#include<pbrBlockNormalGeometric>
vec3 coatNormalW=normalW;
#include<openpbrNormalMapFragment>
#include<openpbrBlockNormalFinal>
#include<openpbrBaseLayerData>
#include<openpbrTransmissionLayerData>
#include<openpbrSubsurfaceLayerData>
#include<openpbrCoatLayerData>
#include<openpbrThinFilmLayerData>
#include<openpbrFuzzLayerData>
#include<openpbrAmbientOcclusionData>
#define CUSTOM_FRAGMENT_UPDATE_ALPHA
#include<depthPrePass>
#define CUSTOM_FRAGMENT_BEFORE_LIGHTS
#ifdef ANISOTROPIC_COAT
geometryInfoAnisoOutParams coatGeoInfo=geometryInfoAniso(
coatNormalW,viewDirectionW.xyz,coat_roughness,geometricNormalW
,vec3(geometry_coat_tangent.x,geometry_coat_tangent.y,coat_roughness_anisotropy),TBN
);
#else
geometryInfoOutParams coatGeoInfo=geometryInfo(
coatNormalW,viewDirectionW.xyz,coat_roughness,geometricNormalW
);
#endif
specular_roughness=mix(specular_roughness,pow(min(1.0,pow(specular_roughness,4.0)+2.0*pow(coat_roughness,4.0)),0.25),coat_weight);
#ifdef ANISOTROPIC_BASE
geometryInfoAnisoOutParams baseGeoInfo=geometryInfoAniso(
normalW,viewDirectionW.xyz,specular_roughness,geometricNormalW
,vec3(geometry_tangent.x,geometry_tangent.y,specular_roughness_anisotropy),TBN
);
#else
geometryInfoOutParams baseGeoInfo=geometryInfo(
normalW,viewDirectionW.xyz,specular_roughness,geometricNormalW
);
#endif
#ifdef FUZZ
vec3 fuzzNormalW=normalize(mix(normalW,coatNormalW,coat_weight));vec3 fuzzTangent=normalize(TBN[0]);fuzzTangent=normalize(fuzzTangent-dot(fuzzTangent,fuzzNormalW)*fuzzNormalW);vec3 fuzzBitangent=cross(fuzzNormalW,fuzzTangent);geometryInfoOutParams fuzzGeoInfo=geometryInfo(
fuzzNormalW,viewDirectionW.xyz,fuzz_roughness,geometricNormalW
);
#endif
ReflectanceParams coatReflectance;coatReflectance=dielectricReflectance(
coat_ior 
,1.0 
,vec3(1.0)
,coat_weight
);
#ifdef THIN_FILM
float thin_film_outside_ior=mix(1.0,coat_ior,coat_weight);
#endif
ReflectanceParams baseDielectricReflectance;{float effectiveCoatIor=mix(1.0,coat_ior,coat_weight);baseDielectricReflectance=dielectricReflectance(
specular_ior 
,effectiveCoatIor 
,specular_color
,specular_weight
);}
ReflectanceParams baseConductorReflectance;baseConductorReflectance=conductorReflectance(base_color,specular_color,specular_weight);vec3 volume_absorption=vec3(1.0);vec3 transmission_tint=vec3(1.0);float surface_translucency_weight=0.0;
#if defined(REFRACTED_BACKGROUND) || defined(REFRACTED_ENVIRONMENT) || defined(REFRACTED_LIGHTS)
#if defined(GEOMETRY_THIN_WALLED)
vec3 refractedViewVector=-viewDirectionW;
#else
#ifdef DISPERSION
vec3 refractedViewVectors[3];float iorDispersionSpread=transmission_dispersion_scale/transmission_dispersion_abbe_number*(specular_ior-1.0);vec3 dispersion_iors=vec3(specular_ior-iorDispersionSpread,specular_ior,specular_ior+iorDispersionSpread);for (int i=0; i<3; i++) {refractedViewVectors[i]=double_refract(-viewDirectionW,normalW,dispersion_iors[i]); }
#else
vec3 refractedViewVector=double_refract(-viewDirectionW,normalW,specular_ior);
#endif
#endif
#ifdef GEOMETRY_THIN_WALLED
float transmission_roughness=specular_roughness;
#else
float transmission_roughness=specular_roughness*clamp(4.0*(specular_ior-1.0),0.001,1.0);
#endif
#if (defined(TRANSMISSION_SLAB) || defined(SUBSURFACE_SLAB))
OpenPBRHomogeneousVolume volumeParams;{
#if defined(TRANSMISSION_SLAB)
OpenPBRHomogeneousVolume transmissionVolumeParams=computeOpenPBRTransmissionVolume(
transmission_color.rgb,
transmission_depth,
transmission_scatter.rgb,
transmission_scatter_anisotropy
);
#endif
#if defined(SUBSURFACE_SLAB)
OpenPBRHomogeneousVolume subsurfaceVolumeParams=computeOpenPBRSubsurfaceVolume(
subsurface_color.rgb,
subsurface_radius,
subsurface_radius_scale.rgb,
subsurface_scatter_anisotropy
);
#endif
#if !defined(TRANSMISSION_SLAB)
volumeParams=subsurfaceVolumeParams;surface_translucency_weight=subsurface_weight;
#elif !defined(SUBSURFACE_SLAB)
volumeParams=transmissionVolumeParams;
#ifdef TRANSMISSION_SLAB_VOLUME
volumeParams.multi_scatter_color=singleScatterToMultiScatterAlbedo(volumeParams.ss_albedo);
#endif
surface_translucency_weight=transmission_weight;
#else
float subsurface_fraction_of_dielectric=(1.0f-transmission_weight)*subsurface_weight;float subsurface_and_transmission_fraction_of_dielectric=subsurface_fraction_of_dielectric+transmission_weight;float reciprocal_of_subsurface_and_transmission_fraction_of_dielectric =
1.0f/maxEps(subsurface_and_transmission_fraction_of_dielectric);float trans_weight=transmission_weight*reciprocal_of_subsurface_and_transmission_fraction_of_dielectric;float subsurf_weight=subsurface_fraction_of_dielectric*reciprocal_of_subsurface_and_transmission_fraction_of_dielectric;volumeParams.scatter_coeff=transmissionVolumeParams.scatter_coeff*trans_weight+subsurfaceVolumeParams.scatter_coeff*subsurf_weight;volumeParams.absorption_coeff=transmissionVolumeParams.absorption_coeff*trans_weight+subsurfaceVolumeParams.absorption_coeff*subsurf_weight;volumeParams.anisotropy=(transmissionVolumeParams.anisotropy*trans_weight+subsurfaceVolumeParams.anisotropy*subsurf_weight)/maxEps(trans_weight+subsurf_weight);volumeParams.extinction_coeff=volumeParams.absorption_coeff+volumeParams.scatter_coeff;volumeParams.ss_albedo=volumeParams.scatter_coeff/maxEps(volumeParams.extinction_coeff);volumeParams.multi_scatter_color=singleScatterToMultiScatterAlbedo(volumeParams.ss_albedo);surface_translucency_weight=subsurface_and_transmission_fraction_of_dielectric;
#endif
}
volume_absorption=exp(-volumeParams.absorption_coeff*geometry_thickness);vec3 backscatter_color=vec3(1.0);{vec3 reduced_scatter=volumeParams.scatter_coeff*vec3(1.0-volumeParams.anisotropy);vec3 reduced_albedo=reduced_scatter/(volumeParams.absorption_coeff+reduced_scatter);vec3 sqrt_term=max(sqrt(1.0-reduced_albedo),0.0001);backscatter_color=(1.0-sqrt_term)/(1.0+sqrt_term);}
#elif defined(TRANSMISSION_SLAB)
surface_translucency_weight=transmission_weight;
#endif
#ifdef SCATTERING
#ifdef GEOMETRY_THIN_WALLED
vec3 iso_scatter_density=vec3(1.0);
#else
#ifdef USE_IRRADIANCE_TEXTURE_FOR_SCATTERING
vec3 mfp=vec3(100.0)/volumeParams.extinction_coeff;vec3 scattered_light_from_irradiance_texture=sss_convolve(sceneIrradianceSampler,sceneDepthSampler,renderTargetSize,mfp,projection,inverseProjection,SSS_SAMPLE_COUNT,noise.xy);float numLights=float(LIGHTCOUNT);
#ifdef REFLECTION
numLights+=1.0;
#endif
scattered_light_from_irradiance_texture/=numLights;
#else
vec3 scattered_light_from_irradiance_texture=vec3(0.0);
#endif
float back_to_iso_scattering_blend=min(1.0+volumeParams.anisotropy,1.0);float iso_to_forward_scattering_blend=max(volumeParams.anisotropy,0.0);vec3 iso_scatter_transmittance=pow(exp(-volumeParams.scatter_coeff*geometry_thickness),vec3(0.2));vec3 iso_scatter_density=clamp(vec3(1.0)-iso_scatter_transmittance,0.0,1.0);transmission_roughness=min(transmission_roughness+pow((1.0-abs(volumeParams.anisotropy))*max3(iso_scatter_density*iso_scatter_density),3.0),1.0);
#endif
volumeParams.multi_scatter_color=mix(volumeParams.ss_albedo,volumeParams.multi_scatter_color,max3(iso_scatter_density));
#endif
#if defined(TRANSMISSION_SLAB) && (!defined(TRANSMISSION_SLAB_VOLUME) || defined(GEOMETRY_THIN_WALLED))
transmission_tint*=transmission_color.rgb;
#ifdef GEOMETRY_THIN_WALLED
float sin2=1.0-baseGeoInfo.NdotV*baseGeoInfo.NdotV;sin2=sin2/(specular_ior*specular_ior);float cos_t=sqrt(1.0-sin2);float pathLength=1.0/cos_t;transmission_tint=pow(transmission_tint,vec3(pathLength));
#else
transmission_tint*=transmission_color.rgb;
#endif
#endif
#if defined(SUBSURFACE_SLAB) && defined(GEOMETRY_THIN_WALLED)
float unweighted_translucency=max(mix(subsurface_weight,1.0f,transmission_weight),0.0001);transmission_tint=mix(vec3(1.0),transmission_tint,transmission_weight/unweighted_translucency);transmission_roughness=mix(1.0,transmission_roughness,transmission_weight/unweighted_translucency);
#endif
float transmission_roughness_alpha=transmission_roughness*transmission_roughness;
#endif
#include<openpbrBackgroundTransmission>
vec3 material_surface_ibl=vec3(0.,0.,0.);
#include<openpbrEnvironmentLighting>
vec3 material_surface_direct=vec3(0.,0.,0.);
#if defined(LIGHT0)
float aggShadow=0.;
#include<openpbrDirectLightingInit>[0..maxSimultaneousLights]
#include<openpbrDirectLightingShadow>[0..maxSimultaneousLights]
#include<openpbrDirectLighting>[0..maxSimultaneousLights]
#endif
vec3 material_surface_emission=vEmissionColor;
#ifdef EMISSION_COLOR
vec3 emissionColorTex=TEXRD(emissionColorSampler,vEmissionColorUV+uvOffset).rgb;
#ifdef EMISSION_COLOR_GAMMA
material_surface_emission*=toLinearSpace(emissionColorTex.rgb);
#else
material_surface_emission*=emissionColorTex.rgb;
#endif
material_surface_emission*= vEmissionColorInfos.y;
#endif
material_surface_emission*=vLightingIntensity.y;
#define CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION
vec4 finalColor=vec4(material_surface_ibl+material_surface_direct+material_surface_emission,alpha);
#define CUSTOM_FRAGMENT_BEFORE_FOG
finalColor=max(finalColor,0.0);
#include<logDepthFragment>
#include<fogFragment>(color,finalColor)
#include<pbrBlockImageProcessing>
#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR
#ifdef PREPASS
#include<openpbrBlockPrePass>
#endif
#if !defined(PREPASS) || defined(WEBGL2)
gl_FragColor=finalColor;
#endif
#include<oitFragment>
#if ORDER_INDEPENDENT_TRANSPARENCY
if (fragDepth==nearestDepth) {frontColor.rgb+=finalColor.rgb*finalColor.a*alphaMultiplier;frontColor.a=1.0-alphaMultiplier*(1.0-finalColor.a);} else {backColor+=finalColor;}
#endif
#include<pbrDebug>
#define CUSTOM_FRAGMENT_MAIN_END
}
`;O.ShadersStore[ll]||(O.ShadersStore[ll]=ul);var dl=[oe,pn,ln,dt,pe,q,I,x,_,b,et,l,ga,le,t,so,ut,si,M,dr,nt,T,ni,r,ii,at,_e,U,_t,ot,D,Z,E,an,_n,lo,po,ne,X,go,ts,ue,gi,is,na,ca,ss,us,ps,re,me,gs,tc,ic,sc,o,uc,pc,gc,tl,il,oi,pi,u,sl,lt,en];for(let e of dl)O.IncludesShadersStore[e.name]||(O.IncludesShadersStore[e.name]=e.shader);var fl={name:ll,shader:ul},pl=`openpbrVertexDeclaration`,ml=`#include<sceneVertexDeclaration>
#ifdef BASE_COLOR
uniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;
#endif
#ifdef BASE_WEIGHT
uniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;
#endif
uniform float vBaseDiffuseRoughness;
#ifdef BASE_DIFFUSE_ROUGHNESS
uniform mat4 baseDiffuseRoughnessMatrix;uniform vec2 vBaseDiffuseRoughnessInfos;
#endif
#ifdef AMBIENT_OCCLUSION
uniform vec2 vAmbientOcclusionInfos;uniform mat4 ambientOcclusionMatrix;
#endif
#ifdef EMISSION_COLOR
uniform vec2 vEmissionColorInfos;uniform mat4 emissionColorMatrix;
#endif
#ifdef LIGHTMAP
uniform vec2 vLightmapInfos;uniform mat4 lightmapMatrix;
#endif
#ifdef BASE_METALNESS
uniform vec2 vBaseMetalnessInfos;uniform mat4 baseMetalnessMatrix;
#endif
#ifdef SPECULAR_WEIGHT
uniform vec2 vSpecularWeightInfos;uniform mat4 specularWeightMatrix;
#endif
#ifdef SPECULAR_COLOR
uniform vec2 vSpecularColorInfos;uniform mat4 specularColorMatrix;
#endif
#ifdef SPECULAR_ROUGHNESS
uniform vec2 vSpecularRoughnessInfos;uniform mat4 specularRoughnessMatrix;
#endif
#ifdef SPECULAR_ROUGHNESS_ANISOTROPY
uniform vec2 vSpecularRoughnessAnisotropyInfos;uniform mat4 specularRoughnessAnisotropyMatrix;
#endif
#ifdef TRANSMISSION_WEIGHT
uniform vec2 vTransmissionWeightInfos;uniform mat4 transmissionWeightMatrix;
#endif
#ifdef TRANSMISSION_COLOR
uniform vec2 vTransmissionColorInfos;uniform mat4 transmissionColorMatrix;
#endif
#ifdef TRANSMISSION_DEPTH
uniform vec2 vTransmissionDepthInfos;uniform mat4 transmissionDepthMatrix;
#endif
#ifdef TRANSMISSION_SCATTER
uniform vec2 vTransmissionScatterInfos;uniform mat4 transmissionScatterMatrix;
#endif
#ifdef TRANSMISSION_DISPERSION_SCALE
uniform vec2 vTransmissionDispersionScaleInfos;uniform mat4 transmissionDispersionScaleMatrix;
#endif
#ifdef SUBSURFACE_WEIGHT
uniform vec2 vSubsurfaceWeightInfos;uniform mat4 subsurfaceWeightMatrix;
#endif
#ifdef SUBSURFACE_COLOR
uniform vec2 vSubsurfaceColorInfos;uniform mat4 subsurfaceColorMatrix;
#endif
#ifdef SUBSURFACE_RADIUS_SCALE
uniform vec2 vSubsurfaceRadiusScaleInfos;uniform mat4 subsurfaceRadiusScaleMatrix;
#endif
#ifdef COAT_WEIGHT
uniform vec2 vCoatWeightInfos;uniform mat4 coatWeightMatrix;
#endif
#ifdef COAT_COLOR
uniform vec2 vCoatColorInfos;uniform mat4 coatColorMatrix;
#endif
#ifdef COAT_ROUGHNESS
uniform vec2 vCoatRoughnessInfos;uniform mat4 coatRoughnessMatrix;
#endif
#ifdef COAT_ROUGHNESS_ANISOTROPY
uniform vec2 vCoatRoughnessAnisotropyInfos;uniform mat4 coatRoughnessAnisotropyMatrix;
#endif
#ifdef COAT_IOR
uniform vec2 vCoatIorInfos;uniform mat4 coatIorMatrix;
#endif
#ifdef COAT_DARKENING
uniform vec2 vCoatDarkeningInfos;uniform mat4 coatDarkeningMatrix;
#endif
#ifdef FUZZ_WEIGHT
uniform vec2 vFuzzWeightInfos;uniform mat4 fuzzWeightMatrix;
#endif
#ifdef FUZZ_COLOR
uniform vec2 vFuzzColorInfos;uniform mat4 fuzzColorMatrix;
#endif
#ifdef FUZZ_ROUGHNESS
uniform vec2 vFuzzRoughnessInfos;uniform mat4 fuzzRoughnessMatrix;
#endif
#ifdef GEOMETRY_NORMAL
uniform vec2 vGeometryNormalInfos;uniform mat4 geometryNormalMatrix;
#endif
#ifdef GEOMETRY_TANGENT
uniform vec2 vGeometryTangentInfos;uniform mat4 geometryTangentMatrix;
#endif
#ifdef GEOMETRY_COAT_NORMAL
uniform vec2 vGeometryCoatNormalInfos;uniform mat4 geometryCoatNormalMatrix;
#endif
#ifdef GEOMETRY_COAT_TANGENT
uniform vec2 vGeometryCoatTangentInfos;uniform mat4 geometryCoatTangentMatrix;
#endif
#ifdef THIN_FILM_WEIGHT
uniform vec2 vThinFilmWeightInfos;uniform mat4 thinFilmWeightMatrix;
#endif
#ifdef THIN_FILM_THICKNESS
uniform vec2 vThinFilmThicknessInfos;uniform mat4 thinFilmThicknessMatrix;
#endif
#ifdef GEOMETRY_OPACITY
uniform mat4 geometryOpacityMatrix;uniform vec2 vGeometryOpacityInfos;
#endif
#ifdef GEOMETRY_THICKNESS
uniform mat4 geometryThicknessMatrix;uniform vec2 vGeometryThicknessInfos;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
uniform vec4 cameraInfo;uniform vec4 vTextureRepetitionHexTilingParams;
#ifdef REFLECTION
uniform vec2 vReflectionInfos;uniform mat4 reflectionMatrix;
#endif
#ifdef NORMAL
#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)
#ifdef USESPHERICALFROMREFLECTIONMAP
#ifdef SPHERICAL_HARMONICS
uniform vec3 vSphericalL00;uniform vec3 vSphericalL1_1;uniform vec3 vSphericalL10;uniform vec3 vSphericalL11;uniform vec3 vSphericalL2_2;uniform vec3 vSphericalL2_1;uniform vec3 vSphericalL20;uniform vec3 vSphericalL21;uniform vec3 vSphericalL22;
#else
uniform vec3 vSphericalX;uniform vec3 vSphericalY;uniform vec3 vSphericalZ;uniform vec3 vSphericalXX_ZZ;uniform vec3 vSphericalYY_ZZ;uniform vec3 vSphericalZZ;uniform vec3 vSphericalXY;uniform vec3 vSphericalYZ;uniform vec3 vSphericalZX;
#endif
#endif
#endif
#endif
#ifdef DETAIL
uniform vec4 vDetailInfos;uniform mat4 detailMatrix;
#endif
#include<decalVertexDeclaration>
#define ADDITIONAL_VERTEX_DECLARATION
`;O.IncludesShadersStore[pl]||(O.IncludesShadersStore[pl]=ml);var hl={name:pl,shader:ml},gl=`openpbrNormalMapVertexDeclaration`,_l=`#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ)
#if defined(TANGENT) && defined(NORMAL) 
varying mat3 vTBN;
#endif
#endif
`;O.IncludesShadersStore[gl]||(O.IncludesShadersStore[gl]=_l);var eu={name:gl,shader:_l},tu=`openpbrNormalMapVertex`,nu=`#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ)
#if defined(TANGENT) && defined(NORMAL)
vec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tangentUpdated.w;vTBN=mat3(finalWorld)*mat3(tbnTangent,tbnBitangent,tbnNormal);
#endif
#endif
`;O.IncludesShadersStore[tu]||(O.IncludesShadersStore[tu]=nu);var ru={name:tu,shader:nu},iu=e({openpbrVertexShader:()=>cu}),au=`openpbrVertexShader`,ou=`#define OPENPBR_VERTEX_SHADER
#define CUSTOM_VERTEX_EXTENSION
precision highp float;
#include<__decl__openpbrVertex>
#define CUSTOM_VERTEX_BEGIN
attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef TANGENT
attribute vec4 tangent;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#include<uvAttributeDeclaration>[2..7]
#include<mainUVVaryingDeclaration>[1..7]
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<helperFunctions>
#include<pbrBRDFFunctions>
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<prePassVertexDeclaration>
#include<samplerVertexDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor)
#include<samplerVertexDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight)
#include<samplerVertexDeclaration>(_DEFINENAME_,BASE_DIFFUSE_ROUGHNESS,_VARYINGNAME_,BaseDiffuseRoughness)
#include<samplerVertexDeclaration>(_DEFINENAME_,BASE_METALNESS,_VARYINGNAME_,BaseMetalness)
#include<samplerVertexDeclaration>(_DEFINENAME_,SPECULAR_WEIGHT,_VARYINGNAME_,SpecularWeight)
#include<samplerVertexDeclaration>(_DEFINENAME_,SPECULAR_COLOR,_VARYINGNAME_,SpecularColor)
#include<samplerVertexDeclaration>(_DEFINENAME_,SPECULAR_ROUGHNESS,_VARYINGNAME_,SpecularRoughness)
#include<samplerVertexDeclaration>(_DEFINENAME_,SPECULAR_ROUGHNESS_ANISOTROPY,_VARYINGNAME_,SpecularRoughnessAnisotropy)
#include<samplerVertexDeclaration>(_DEFINENAME_,TRANSMISSION_WEIGHT,_VARYINGNAME_,TransmissionWeight)
#include<samplerVertexDeclaration>(_DEFINENAME_,TRANSMISSION_COLOR,_VARYINGNAME_,TransmissionColor)
#include<samplerVertexDeclaration>(_DEFINENAME_,TRANSMISSION_DEPTH,_VARYINGNAME_,TransmissionDepth)
#include<samplerVertexDeclaration>(_DEFINENAME_,TRANSMISSION_SCATTER,_VARYINGNAME_,TransmissionScatter)
#include<samplerVertexDeclaration>(_DEFINENAME_,TRANSMISSION_DISPERSION_SCALE,_VARYINGNAME_,TransmissionDispersionScale)
#include<samplerVertexDeclaration>(_DEFINENAME_,SUBSURFACE_WEIGHT,_VARYINGNAME_,SubsurfaceWeight)
#include<samplerVertexDeclaration>(_DEFINENAME_,SUBSURFACE_COLOR,_VARYINGNAME_,SubsurfaceColor)
#include<samplerVertexDeclaration>(_DEFINENAME_,SUBSURFACE_RADIUS_SCALE,_VARYINGNAME_,SubsurfaceRadiusScale)
#include<samplerVertexDeclaration>(_DEFINENAME_,COAT_WEIGHT,_VARYINGNAME_,CoatWeight)
#include<samplerVertexDeclaration>(_DEFINENAME_,COAT_COLOR,_VARYINGNAME_,CoatColor)
#include<samplerVertexDeclaration>(_DEFINENAME_,COAT_ROUGHNESS,_VARYINGNAME_,CoatRoughness)
#include<samplerVertexDeclaration>(_DEFINENAME_,COAT_ROUGHNESS_ANISOTROPY,_VARYINGNAME_,CoatRoughnessAnisotropy)
#include<samplerVertexDeclaration>(_DEFINENAME_,COAT_DARKENING,_VARYINGNAME_,CoatDarkening)
#include<samplerVertexDeclaration>(_DEFINENAME_,FUZZ_WEIGHT,_VARYINGNAME_,FuzzWeight)
#include<samplerVertexDeclaration>(_DEFINENAME_,FUZZ_COLOR,_VARYINGNAME_,FuzzColor)
#include<samplerVertexDeclaration>(_DEFINENAME_,FUZZ_ROUGHNESS,_VARYINGNAME_,FuzzRoughness)
#include<samplerVertexDeclaration>(_DEFINENAME_,GEOMETRY_NORMAL,_VARYINGNAME_,GeometryNormal)
#include<samplerVertexDeclaration>(_DEFINENAME_,GEOMETRY_TANGENT,_VARYINGNAME_,GeometryTangent)
#include<samplerVertexDeclaration>(_DEFINENAME_,GEOMETRY_COAT_NORMAL,_VARYINGNAME_,GeometryCoatNormal)
#include<samplerVertexDeclaration>(_DEFINENAME_,GEOMETRY_COAT_TANGENT,_VARYINGNAME_,GeometryCoatTangent)
#include<samplerVertexDeclaration>(_DEFINENAME_,GEOMETRY_OPACITY,_VARYINGNAME_,GeometryOpacity)
#include<samplerVertexDeclaration>(_DEFINENAME_,GEOMETRY_THICKNESS,_VARYINGNAME_,GeometryThickness)
#include<samplerVertexDeclaration>(_DEFINENAME_,EMISSION_COLOR,_VARYINGNAME_,EmissionColor)
#include<samplerVertexDeclaration>(_DEFINENAME_,THIN_FILM_WEIGHT,_VARYINGNAME_,ThinFilmWeight)
#include<samplerVertexDeclaration>(_DEFINENAME_,THIN_FILM_THICKNESS,_VARYINGNAME_,ThinFilmThickness)
#include<samplerVertexDeclaration>(_DEFINENAME_,AMBIENT_OCCLUSION,_VARYINGNAME_,AmbientOcclusion)
#include<samplerVertexDeclaration>(_DEFINENAME_,DECAL,_VARYINGNAME_,Decal)
#include<samplerVertexDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail)
varying vec3 vPositionW;
#if defined(MULTIVIEW) && (defined(REFRACTED_BACKGROUND_EYE_LAYERS) || defined(SS_REFRACTIONMAP_EYE_LAYERS))
varying float vEyeLayer;
#endif
#if DEBUGMODE>0
varying vec4 vClipSpacePosition;
#endif
#ifdef NORMAL
varying vec3 vNormalW;
#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)
varying vec3 vEnvironmentIrradiance;
#include<harmonicsFunctions>
#endif
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<openpbrNormalMapVertexDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#ifdef REFLECTIONMAP_SKYBOX
varying vec3 vPositionUVW;
#endif
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
varying vec3 vDirectionW;
#endif
#include<logDepthDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
vec3 positionUpdated=position;
#ifdef NORMAL
vec3 normalUpdated=normal;
#endif
#ifdef TANGENT
vec4 tangentUpdated=tangent;
#endif
#ifdef UV1
vec2 uvUpdated=uv;
#endif
#ifdef UV2
vec2 uv2Updated=uv2;
#endif
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#ifdef REFLECTIONMAP_SKYBOX
vPositionUVW=positionUpdated;
#endif
#define CUSTOM_VERTEX_UPDATE_POSITION
#define CUSTOM_VERTEX_UPDATE_NORMAL
#include<instancesVertex>
#if defined(PREPASS) && ((defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY_LINEAR)) && !defined(BONES_VELOCITY_ENABLED)
vCurrentPosition=viewProjection*finalWorld*vec4(positionUpdated,1.0);vPreviousPosition=previousViewProjection*finalPreviousWorld*vec4(positionUpdated,1.0);
#endif
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);vPositionW=vec3(worldPos);
#ifdef PREPASS
#include<prePassVertex>
#endif
#ifdef NORMAL
mat3 normalWorld=mat3(finalWorld);
#if defined(INSTANCES) && defined(THIN_INSTANCES)
vNormalW=normalUpdated/vec3(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vNormalW=normalize(normalWorld*vNormalW);
#else
#ifdef NONUNIFORMSCALING
normalWorld=transposeMat3(inverseMat3(normalWorld));
#endif
vNormalW=normalize(normalWorld*normalUpdated);
#endif
#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)
#if BASE_DIFFUSE_MODEL != BRDF_DIFFUSE_MODEL_LAMBERT && BASE_DIFFUSE_MODEL != BRDF_DIFFUSE_MODEL_LEGACY
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);
#if !defined(NATIVE) && !defined(WEBGPU)
bool bbb=any(isnan(position));if (bbb) { }
#endif
float NdotV=max(dot(vNormalW,viewDirectionW),0.0);vec3 roughNormal=mix(vNormalW,viewDirectionW,(0.5*(1.0-NdotV))*vBaseDiffuseRoughness);vec3 reflectionVector=vec3(reflectionMatrix*vec4(roughNormal,0)).xyz;
#else
vec3 reflectionVector=vec3(reflectionMatrix*vec4(vNormalW,0)).xyz;
#endif
#ifdef REFLECTIONMAP_OPPOSITEZ
reflectionVector.z*=-1.0;
#endif
vEnvironmentIrradiance=computeEnvironmentIrradiance(reflectionVector);
#endif
#endif
#define CUSTOM_VERTEX_UPDATE_WORLDPOS
#if defined(MULTIVIEW) && (defined(REFRACTED_BACKGROUND_EYE_LAYERS) || defined(SS_REFRACTIONMAP_EYE_LAYERS))
vEyeLayer=float(gl_ViewID_OVR);
#endif
#ifdef MULTIVIEW
if (gl_ViewID_OVR==0u) {gl_Position=viewProjection*worldPos;} else {gl_Position=viewProjectionR*worldPos;}
#else
gl_Position=viewProjection*worldPos;
#endif
#if DEBUGMODE>0
vClipSpacePosition=gl_Position;
#endif
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
vDirectionW=normalize(vec3(finalWorld*vec4(positionUpdated,0.0)));
#endif
#ifndef UV1
vec2 uvUpdated=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2Updated=vec2(0.,0.);
#endif
#ifdef MAINUV1
vMainUV1=uvUpdated;
#endif
#ifdef MAINUV2
vMainUV2=uv2Updated;
#endif
#include<uvVariableDeclaration>[3..7]
#include<samplerVertexImplementation>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_MATRIXNAME_,baseColor,_INFONAME_,BaseColorInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_MATRIXNAME_,baseWeight,_INFONAME_,BaseWeightInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,BASE_DIFFUSE_ROUGHNESS,_VARYINGNAME_,BaseDiffuseRoughness,_MATRIXNAME_,baseDiffuseRoughness,_INFONAME_,BaseDiffuseRoughnessInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,BASE_METALNESS,_VARYINGNAME_,BaseMetalness,_MATRIXNAME_,baseMetalness,_INFONAME_,BaseMetalnessInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,SPECULAR_WEIGHT,_VARYINGNAME_,SpecularWeight,_MATRIXNAME_,specularWeight,_INFONAME_,SpecularWeightInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,SPECULAR_COLOR,_VARYINGNAME_,SpecularColor,_MATRIXNAME_,specularColor,_INFONAME_,SpecularColorInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,SPECULAR_ROUGHNESS,_VARYINGNAME_,SpecularRoughness,_MATRIXNAME_,specularRoughness,_INFONAME_,SpecularRoughnessInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,SPECULAR_ROUGHNESS_ANISOTROPY,_VARYINGNAME_,SpecularRoughnessAnisotropy,_MATRIXNAME_,specularRoughnessAnisotropy,_INFONAME_,SpecularRoughnessAnisotropyInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,TRANSMISSION_WEIGHT,_VARYINGNAME_,TransmissionWeight,_MATRIXNAME_,transmissionWeight,_INFONAME_,TransmissionWeightInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,TRANSMISSION_COLOR,_VARYINGNAME_,TransmissionColor,_MATRIXNAME_,transmissionColor,_INFONAME_,TransmissionColorInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,TRANSMISSION_DEPTH,_VARYINGNAME_,TransmissionDepth,_MATRIXNAME_,transmissionDepth,_INFONAME_,TransmissionDepthInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,TRANSMISSION_SCATTER,_VARYINGNAME_,TransmissionScatter,_MATRIXNAME_,transmissionScatter,_INFONAME_,TransmissionScatterInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,TRANSMISSION_DISPERSION_SCALE,_VARYINGNAME_,TransmissionDispersionScale,_MATRIXNAME_,transmissionDispersionScale,_INFONAME_,TransmissionDispersionScaleInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,SUBSURFACE_WEIGHT,_VARYINGNAME_,SubsurfaceWeight,_MATRIXNAME_,subsurfaceWeight,_INFONAME_,SubsurfaceWeightInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,SUBSURFACE_COLOR,_VARYINGNAME_,SubsurfaceColor,_MATRIXNAME_,subsurfaceColor,_INFONAME_,SubsurfaceColorInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,SUBSURFACE_RADIUS_SCALE,_VARYINGNAME_,SubsurfaceRadiusScale,_MATRIXNAME_,subsurfaceRadiusScale,_INFONAME_,SubsurfaceRadiusScaleInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,COAT_WEIGHT,_VARYINGNAME_,CoatWeight,_MATRIXNAME_,coatWeight,_INFONAME_,CoatWeightInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,COAT_COLOR,_VARYINGNAME_,CoatColor,_MATRIXNAME_,coatColor,_INFONAME_,CoatColorInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,COAT_ROUGHNESS,_VARYINGNAME_,CoatRoughness,_MATRIXNAME_,coatRoughness,_INFONAME_,CoatRoughnessInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,COAT_ROUGHNESS_ANISOTROPY,_VARYINGNAME_,CoatRoughnessAnisotropy,_MATRIXNAME_,coatRoughnessAnisotropy,_INFONAME_,CoatRoughnessAnisotropyInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,COAT_DARKENING,_VARYINGNAME_,CoatDarkening,_MATRIXNAME_,coatDarkening,_INFONAME_,CoatDarkeningInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,FUZZ_WEIGHT,_VARYINGNAME_,FuzzWeight,_MATRIXNAME_,fuzzWeight,_INFONAME_,FuzzWeightInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,FUZZ_COLOR,_VARYINGNAME_,FuzzColor,_MATRIXNAME_,fuzzColor,_INFONAME_,FuzzColorInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,FUZZ_ROUGHNESS,_VARYINGNAME_,FuzzRoughness,_MATRIXNAME_,fuzzRoughness,_INFONAME_,FuzzRoughnessInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,GEOMETRY_NORMAL,_VARYINGNAME_,GeometryNormal,_MATRIXNAME_,geometryNormal,_INFONAME_,GeometryNormalInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,GEOMETRY_COAT_NORMAL,_VARYINGNAME_,GeometryCoatNormal,_MATRIXNAME_,geometryCoatNormal,_INFONAME_,GeometryCoatNormalInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,GEOMETRY_COAT_TANGENT,_VARYINGNAME_,GeometryCoatTangent,_MATRIXNAME_,geometryCoatTangent,_INFONAME_,GeometryCoatTangentInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,GEOMETRY_OPACITY,_VARYINGNAME_,GeometryOpacity,_MATRIXNAME_,geometryOpacity,_INFONAME_,GeometryOpacityInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,GEOMETRY_THICKNESS,_VARYINGNAME_,GeometryThickness,_MATRIXNAME_,geometryThickness,_INFONAME_,GeometryThicknessInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,GEOMETRY_TANGENT,_VARYINGNAME_,GeometryTangent,_MATRIXNAME_,geometryTangent,_INFONAME_,GeometryTangentInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,EMISSION_COLOR,_VARYINGNAME_,EmissionColor,_MATRIXNAME_,emissionColor,_INFONAME_,EmissionColorInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,THIN_FILM_WEIGHT,_VARYINGNAME_,ThinFilmWeight,_MATRIXNAME_,thinFilmWeight,_INFONAME_,ThinFilmWeightInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,THIN_FILM_THICKNESS,_VARYINGNAME_,ThinFilmThickness,_MATRIXNAME_,thinFilmThickness,_INFONAME_,ThinFilmThicknessInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,AMBIENT_OCCLUSION,_VARYINGNAME_,AmbientOcclusion,_MATRIXNAME_,ambientOcclusion,_INFONAME_,AmbientOcclusionInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,DECAL,_VARYINGNAME_,Decal,_MATRIXNAME_,decal,_INFONAME_,DecalInfos.x)
#include <samplerVertexImplementation>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_MATRIXNAME_,detail,_INFONAME_,DetailInfos.x)
#include<openpbrNormalMapVertex>
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;O.ShadersStore[au]||(O.ShadersStore[au]=ou);var su=[da,y,hl,I,x,_,sn,b,T,Z,cr,ti,aa,ua,f,U,eu,ta,di,rn,fa,ur,pa,M,sa,or,mr,n,mt,_r,ei,li,ru,ir,gn,hi,nr,hr];for(let e of su)O.IncludesShadersStore[e.name]||(O.IncludesShadersStore[e.name]=e.shader);var cu={name:au,shader:ou};export{eo as t};