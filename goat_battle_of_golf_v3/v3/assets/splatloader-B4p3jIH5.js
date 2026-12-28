import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$n as ie,A as oe,Ar as ce,Cr as i,Dn as a,Dr as o,En as s,Er as c,F as l,Fn as u,Ft as d,I as f,Lr as p,Mr as m,Nn as h,Or as g,Ot as _,P as v,Pt as y,Qn as b,Rr as x,Tr as S,Tt as C,U,Un as T,_t as E,bt as D,er as O,fn as k,hn as A,ir as j,j as M,jn as N,jr as P,kt as F,mr as ee,on,zr as ne}from"./babylon-qwMvb0WD.js";import{a as re,c as t,d as ae,f as I,h as n,i as se,l as r,m as L,n as le,o as R,p as ue,r as de,s as et,u as tt}from"./loaders-CPpa4Mzm.js";var nt=`meshUboDeclaration`,rt=`struct Mesh {world : mat4x4<f32>,
visibility : f32,};var<uniform> mesh : Mesh;
#define WORLD_UBO
`;b.IncludesShadersStoreWGSL[nt]||(b.IncludesShadersStoreWGSL[nt]=rt);var it={name:nt,shader:rt},at=`sceneUboDeclaration`,ot=`struct Scene {viewProjection : mat4x4<f32>,
#ifdef MULTIVIEW
viewProjectionR : mat4x4<f32>,
#endif 
view : mat4x4<f32>,
projection : mat4x4<f32>,
vEyePosition : vec4<f32>,
inverseProjection : mat4x4<f32>,
previousViewProjection : mat4x4<f32>,
taaJitter : vec2<f32>,};
#define SCENE_UBO
var<uniform> scene : Scene;
`;b.IncludesShadersStoreWGSL[at]||(b.IncludesShadersStoreWGSL[at]=ot);var st={name:at,shader:ot},ct=`fogFragment`,lt=`#ifdef FOG
var fog: f32=CalcFogFactor();
#ifdef PBR
fog=toLinearSpace(fog);
#endif
color= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);
#endif
`;b.IncludesShadersStoreWGSL[ct]||(b.IncludesShadersStoreWGSL[ct]=lt);var ut={name:ct,shader:lt},dt=`logDepthFragment`,en=`#ifdef LOGARITHMICDEPTH
fragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;
#endif
`;b.IncludesShadersStoreWGSL[dt]||(b.IncludesShadersStoreWGSL[dt]=en);var tn={name:dt,shader:en},nn=e({gaussianPointSplattingBlitPixelShaderWGSL:()=>te}),rn=`gaussianPointSplattingBlitPixelShader`,an=`uniform resolution: vec2f;uniform projZ: vec4f;uniform inverseProjection: mat4x4f;uniform useInverseProjection: f32;uniform logarithmicDepthConstant: f32;varying vScreenUv: vec2f;var<storage,read> accumBuffer : array<vec4f>;var<storage,read> accumDepth : array<f32>;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
let res=uniforms.resolution;let uv=clamp(fragmentInputs.vScreenUv,vec2f(0.0,0.0),vec2f(0.99999,0.99999));let pixel=vec2u(uv*res);let idx=pixel.y*u32(res.x)+pixel.x;let accumulated=accumBuffer[idx];if (accumulated.w<0.0015) {discard;}
fragmentOutputs.color=vec4f(accumulated.rgb,accumulated.w);var depth=accumDepth[idx];if (uniforms.logarithmicDepthConstant>0.0) {var clipW : f32;if (uniforms.useInverseProjection>0.5) {let ndcXY=(vec2f(pixel)+0.5)/res*2.0-1.0;let unprojected=uniforms.inverseProjection*vec4f(ndcXY,depth,1.0);clipW=1.0/unprojected.w;} else {let vz=(depth*uniforms.projZ.w-uniforms.projZ.z)/(uniforms.projZ.x-depth*uniforms.projZ.y);clipW=uniforms.projZ.y*vz+uniforms.projZ.w;}
depth=log2(max(0.000001,1.0+clipW))*uniforms.logarithmicDepthConstant*0.5;}
fragmentOutputs.fragDepth=depth;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;b.ShadersStoreWGSL[rn]||(b.ShadersStoreWGSL[rn]=an);var te={name:rn,shader:an},sn=e({gaussianPointSplattingBlitVertexShaderWGSL:()=>un}),cn=`gaussianPointSplattingBlitVertexShader`,ln=`attribute position: vec3f;varying vScreenUv: vec2f;
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.position=vec4f(vertexInputs.position.xy,0.0,1.0);vertexOutputs.vScreenUv=vertexInputs.position.xy*0.5+vec2f(0.5,0.5);
#define CUSTOM_VERTEX_MAIN_END
}
`;b.ShadersStoreWGSL[cn]||(b.ShadersStoreWGSL[cn]=ln);var un={name:cn,shader:ln},dn=e({gaussianPointSplattingDepthBlitPixelShaderWGSL:()=>nr}),er=`gaussianPointSplattingDepthBlitPixelShader`,tr=`uniform resolution: vec2f;uniform depthValues: vec2f;uniform projZ: vec4f;uniform inverseProjection: mat4x4f;uniform useInverseProjection: f32;uniform reverseDepth: f32;varying vScreenUv: vec2f;var<storage,read> accumBuffer : array<vec4f>;var<storage,read> accumDepth : array<f32>;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
let res=uniforms.resolution;let uv=clamp(fragmentInputs.vScreenUv,vec2f(0.0,0.0),vec2f(0.99999,0.99999));let pixel=vec2u(uv*res);let idx=pixel.y*u32(res.x)+pixel.x;if (accumBuffer[idx].w<0.0015) {discard;}
let ndc=accumDepth[idx];var clipZ : f32;if (uniforms.useInverseProjection>0.5) {let ndcXY=(vec2f(pixel)+0.5)/res*2.0-1.0;let unprojected=uniforms.inverseProjection*vec4f(ndcXY,ndc,1.0);clipZ=ndc/unprojected.w;} else {let denom=uniforms.projZ.x-ndc*uniforms.projZ.y;let vz=(ndc*uniforms.projZ.w-uniforms.projZ.z)/denom;clipZ=uniforms.projZ.x*vz+uniforms.projZ.z;}
let signedClipZ=select(clipZ,-clipZ,uniforms.reverseDepth>0.5);let metric=(signedClipZ+uniforms.depthValues.x)/uniforms.depthValues.y;fragmentOutputs.color=vec4f(metric,0.0,0.0,1.0);fragmentOutputs.fragDepth=ndc;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;b.ShadersStoreWGSL[er]||(b.ShadersStoreWGSL[er]=tr);var nr={name:er,shader:tr},rr=`gaussianSplattingFragmentDeclaration`,ir=`fn gaussianColor(inColor: vec4f,inPosition: vec2f)->vec4f
{var A : f32=-dot(inPosition,inPosition);if (A>-4.0)
{var B: f32=min(1.0,exp(A)*inColor.a);
#include<logDepthFragment>
var color: vec4f=vec4f(inColor.rgb,B);
#ifdef FOG
#include<fogFragment>
#endif
return color;} else {return vec4f(0.0);}}
`;b.IncludesShadersStoreWGSL[rr]||(b.IncludesShadersStoreWGSL[rr]=ir);var ar={name:rr,shader:ir},or=`gaussianSplattingShared`,sr=`fn computeCov2D(covA: vec3f,covB: vec3f,modelView: mat4x4f,camspace: vec3f,focal: vec2f,isOrtho: bool)->mat3x3f {let Vrk=mat3x3f(
covA.x,covA.y,covA.z,
covA.y,covB.x,covB.y,
covA.z,covB.y,covB.z);var J: mat3x3f;if (isOrtho) {J=mat3x3f(focal.x,0.0,0.0,0.0,focal.y,0.0,0.0,0.0,0.0);} else {J=mat3x3f(
focal.x/camspace.z,0.0,-(focal.x*camspace.x)/(camspace.z*camspace.z),
0.0,focal.y/camspace.z,-(focal.y*camspace.y)/(camspace.z*camspace.z),
0.0,0.0,0.0);}
let T=transpose(mat3x3f(modelView[0].xyz,modelView[1].xyz,modelView[2].xyz))*J;return transpose(T)*Vrk*T;}
fn computeColorFromSHDegree(dir: vec3f,sh: array<vec3<f32>,25>,_so1: f32,_so2: f32,_so3: f32,_so4: f32)->vec3f
{let SH_C0: f32=0.28209479;let SH_C1: f32=0.48860251;var SH_C2: array<f32,5>=array<f32,5>(
1.092548430,
-1.09254843,
0.315391565,
-1.09254843,
0.546274215
);var SH_C3: array<f32,7>=array<f32,7>(
-0.59004358,
2.890611442,
-0.45704579,
0.373176332,
-0.45704579,
1.445305721,
-0.59004358
);var SH_C4: array<f32,9>=array<f32,9>(
2.5033429418,
-1.7701307698,
0.9461746958,
-0.6690465436,
0.1057855469,
-0.6690465436,
0.4730873479,
-1.7701307698,
0.6258357354
);var result: vec3f=/*SH_C0**/sh[0];
#if SH_DEGREE>0
let x: f32=dir.x;let y: f32=dir.y;let z: f32=dir.z;result+=_so1*(-SH_C1*y*sh[1]+SH_C1*z*sh[2]-SH_C1*x*sh[3]);
#if SH_DEGREE>1
let xx: f32=x*x;let yy: f32=y*y;let zz: f32=z*z;let xy: f32=x*y;let yz: f32=y*z;let xz: f32=x*z;result+=_so2*(
SH_C2[0]*xy*sh[4] +
SH_C2[1]*yz*sh[5] +
SH_C2[2]*(2.0f*zz-xx-yy)*sh[6] +
SH_C2[3]*xz*sh[7] +
SH_C2[4]*(xx-yy)*sh[8]);
#if SH_DEGREE>2
result+=_so3*(
SH_C3[0]*y*(3.0f*xx-yy)*sh[9] +
SH_C3[1]*xy*z*sh[10] +
SH_C3[2]*y*(4.0f*zz-xx-yy)*sh[11] +
SH_C3[3]*z*(2.0f*zz-3.0f*xx-3.0f*yy)*sh[12] +
SH_C3[4]*x*(4.0f*zz-xx-yy)*sh[13] +
SH_C3[5]*z*(xx-yy)*sh[14] +
SH_C3[6]*x*(xx-3.0f*yy)*sh[15]);
#if SH_DEGREE>3
result+=_so4*(
SH_C4[0]*x*y*(xx-yy)*sh[16] +
SH_C4[1]*y*z*(3.0f*xx-yy)*sh[17] +
SH_C4[2]*x*y*(7.0f*zz-1.0f)*sh[18] +
SH_C4[3]*y*z*(7.0f*zz-3.0f)*sh[19] +
SH_C4[4]*(zz*(35.0f*zz-30.0f)+3.0f)*sh[20] +
SH_C4[5]*x*z*(7.0f*zz-3.0f)*sh[21] +
SH_C4[6]*(xx-yy)*(7.0f*zz-1.0f)*sh[22] +
SH_C4[7]*x*z*(xx-3.0f*yy)*sh[23] +
SH_C4[8]*(xx*(xx-3.0f*yy)-yy*(3.0f*xx-yy))*sh[24]);
#endif
#endif
#endif
#endif
return result;}
`;b.IncludesShadersStoreWGSL[or]||(b.IncludesShadersStoreWGSL[or]=sr);var cr={name:or,shader:sr},lr=`gaussianSplatting`,ur=`fn getDataUV(index: f32,dataTextureSize: vec2f)->vec2<f32> {let y: f32=floor(index/dataTextureSize.x);let x: f32=index-y*dataTextureSize.x;return vec2f((x+0.5),(y+0.5));}
struct Splat {center: vec4f,
color: vec4f,
covA: vec4f,
covB: vec4f,
#if SH_DEGREE>0
sh0: vec4<u32>,
#endif
#if SH_DEGREE>1
sh1: vec4<u32>,
#endif
#if SH_DEGREE>2
sh2: vec4<u32>,
#endif
#if SH_DEGREE>3
sh3: vec4<u32>,
sh4: vec4<u32>,
#endif
#if IS_COMPOUND
partIndex: u32,
#endif
#if defined(IS_FOR_VOXELIZATION)
rotationA: vec4f,
rotationB: vec4f,
rotationScale: vec4f,
#endif
#ifdef USE_SOG
splatIndex: f32,
#endif
};fn getSplatIndex(localIndex: i32,splatIndex0: vec4f,splatIndex1: vec4f,splatIndex2: vec4f,splatIndex3: vec4f)->f32 {var splatIndex: f32;switch (localIndex)
{case 0:
{splatIndex=splatIndex0.x;break;}
case 1:
{splatIndex=splatIndex0.y;break;}
case 2:
{splatIndex=splatIndex0.z;break;}
case 3:
{splatIndex=splatIndex0.w;break;}
case 4:
{splatIndex=splatIndex1.x;break;}
case 5:
{splatIndex=splatIndex1.y;break;}
case 6:
{splatIndex=splatIndex1.z;break;}
case 7:
{splatIndex=splatIndex1.w;break;}
case 8:
{splatIndex=splatIndex2.x;break;}
case 9:
{splatIndex=splatIndex2.y;break;}
case 10:
{splatIndex=splatIndex2.z;break;}
case 11:
{splatIndex=splatIndex2.w;break;}
case 12:
{splatIndex=splatIndex3.x;break;}
case 13:
{splatIndex=splatIndex3.y;break;}
case 14:
{splatIndex=splatIndex3.z;break;}
default:
{splatIndex=splatIndex3.w;break;}}
return splatIndex;}
fn readSplat(splatIndex: f32,dataTextureSize: vec2f)->Splat {var splat: Splat;let splatUV=getDataUV(splatIndex,dataTextureSize);let splatUVi32=vec2<i32>(i32(splatUV.x),i32(splatUV.y));
#ifdef USE_SOG
let sogSize=vec2<i32>(textureDimensions(centersTexture,0));let sogOutOfBounds=splatUVi32.x>=sogSize.x || splatUVi32.y>=sogSize.y;let sogUV=min(splatUVi32,sogSize-vec2<i32>(1));let mL=textureLoad(centersTexture,sogUV,0);let mU=textureLoad(covariancesATexture,sogUV,0);let sRaw=textureLoad(covariancesBTexture,sogUV,0);let qRaw=textureLoad(sogQuatsTexture,sogUV,0);let c0=textureLoad(colorsTexture,sogUV,0);let q16=(mU.xyz*256.0+mL.xyz)*(255.0/65535.0);let nPos=mix(uniforms.sogMeansMin,uniforms.sogMeansMax,q16);let center3=sign(nPos)*(exp(abs(nPos))-vec3f(1.0));splat.center=vec4f(center3,1.0);
#ifdef USE_SOG_V2
let sIdx=floor(sRaw.xyz*255.0+0.5);var splatScale: vec3f;splatScale.x=exp(textureLoad(sogCodebookTexture,vec2<i32>(i32(sIdx.x),0),0).r);splatScale.y=exp(textureLoad(sogCodebookTexture,vec2<i32>(i32(sIdx.y),0),0).r);splatScale.z=exp(textureLoad(sogCodebookTexture,vec2<i32>(i32(sIdx.z),0),0).r);
#else
let splatScale=exp(mix(uniforms.sogScalesMin,uniforms.sogScalesMax,sRaw.xyz));
#endif
var quat: vec4f;
#ifdef USE_SOG_V3
let qp=(floor(qRaw.xyz*255.0+0.5)-vec3f(128.0))/127.0;let qr=length(qp);let qTheta=1.5707963267948966*qr;var qk=0.0;if (qr>0.0) { qk=sin(qTheta)/qr; }
quat=vec4f(cos(qTheta),qp*qk);
#else
let invSqrt2: f32=0.70710678118;let qabc=(qRaw.xyz-vec3f(0.5))*2.0*invSqrt2;let qMode=i32(qRaw.w*255.0+0.5)-252;let qd=sqrt(max(0.0,1.0-dot(qabc,qabc)));if (qMode==0) { quat=vec4f(qd,qabc.x,qabc.y,qabc.z); }
else if (qMode==1) { quat=vec4f(qabc.x,qd,qabc.y,qabc.z); }
else if (qMode==2) { quat=vec4f(qabc.x,qabc.y,qd,qabc.z); }
else { quat=vec4f(qabc.x,qabc.y,qabc.z,qd); }
#endif
let qw=quat.x; let qx=quat.y; let qy=quat.z; let qz=quat.w;let R=mat3x3<f32>(
1.0-2.0*(qy*qy+qz*qz),2.0*(qx*qy+qw*qz), 2.0*(qx*qz-qw*qy),
2.0*(qx*qy-qw*qz), 1.0-2.0*(qx*qx+qz*qz),2.0*(qy*qz+qw*qx),
2.0*(qx*qz+qw*qy), 2.0*(qy*qz-qw*qx), 1.0-2.0*(qx*qx+qy*qy)
);let S2=mat3x3<f32>(
4.0*splatScale.x*splatScale.x,0.0,0.0,
0.0,4.0*splatScale.y*splatScale.y,0.0,
0.0,0.0,4.0*splatScale.z*splatScale.z
);let Sigma=R*S2*transpose(R);splat.covA=vec4f(Sigma[0][0],Sigma[0][1],Sigma[0][2],Sigma[1][1]);splat.covB=vec4f(Sigma[1][2],Sigma[2][2],0.0,0.0);let SH_C0_SOG: f32=0.28209479177387814;
#ifdef USE_SOG_V2
var c3: vec3f;c3.x=textureLoad(sogCodebookTexture,vec2<i32>(256+i32(c0.x*255.0+0.5),0),0).r;c3.y=textureLoad(sogCodebookTexture,vec2<i32>(256+i32(c0.y*255.0+0.5),0),0).r;c3.z=textureLoad(sogCodebookTexture,vec2<i32>(256+i32(c0.z*255.0+0.5),0),0).r;let colRgb=vec3f(0.5)+c3*SH_C0_SOG;
#ifdef USE_SOG_V3
let colA=(c0.w*255.0/204.0)*(c0.w*255.0/204.0);
#else
let colA=c0.w;
#endif
#else
let cLerp=mix(uniforms.sogSh0Min,uniforms.sogSh0Max,c0);let colRgb=vec3f(0.5)+cLerp.xyz*SH_C0_SOG;let colA=1.0/(1.0+exp(-cLerp.w));
#endif
splat.color=vec4f(colRgb,select(colA,0.0,sogOutOfBounds));splat.splatIndex=splatIndex;
#else
splat.center=textureLoad(centersTexture,splatUVi32,0);splat.color=textureLoad(colorsTexture,splatUVi32,0);
#if !defined(IS_FOR_VOXELIZATION)
splat.covA=textureLoad(covariancesATexture,splatUVi32,0)*splat.center.w;splat.covB=textureLoad(covariancesBTexture,splatUVi32,0)*splat.center.w;
#endif
#endif
#if SH_DEGREE>0 && !defined(USE_SOG)
splat.sh0=textureLoad(shTexture0,splatUVi32,0);
#endif
#if SH_DEGREE>1 && !defined(USE_SOG)
splat.sh1=textureLoad(shTexture1,splatUVi32,0);
#endif
#if SH_DEGREE>2 && !defined(USE_SOG)
splat.sh2=textureLoad(shTexture2,splatUVi32,0);
#endif
#if SH_DEGREE>3 && !defined(USE_SOG)
splat.sh3=textureLoad(shTexture3,splatUVi32,0);splat.sh4=textureLoad(shTexture4,splatUVi32,0);
#endif
#if IS_COMPOUND
splat.partIndex=u32(textureLoad(partIndicesTexture,splatUVi32,0).r*255.0+0.5);
#endif
#if defined(IS_FOR_VOXELIZATION)
splat.rotationA=textureLoad(rotationsATexture,splatUVi32,0);splat.rotationB=textureLoad(rotationsBTexture,splatUVi32,0);splat.rotationScale=textureLoad(rotationScaleTexture,splatUVi32,0);
#endif
return splat;}
#include<gaussianSplattingShared>
fn decompose(value: u32)->vec4f
{let components : vec4f=vec4f(
f32((value ) & 255u),
f32((value>>u32( 8)) & 255u),
f32((value>>u32(16)) & 255u),
f32((value>>u32(24)) & 255u));return components*vec4f(2./255.)-vec4f(1.);}
#ifdef USE_SOG
fn computeSH(splat: Splat,dir: vec3f)->vec3f
{
#if SH_DEGREE>0
var sh: array<vec3<f32>,25>;sh[0]=vec3f(0.,0.,0.);let labelSize=textureDimensions(sogShNLabelsTexture,0);let idx=i32(splat.splatIndex+0.5);let lw=i32(labelSize.x);let lx=idx-(idx/lw)*lw;let ly=idx/lw;let labelRaw=textureLoad(sogShNLabelsTexture,vec2<i32>(lx,ly),0);var n=i32(labelRaw.r*255.0+0.5)+i32(labelRaw.g*255.0+0.5)*256;
#ifdef USE_SOG_V3
n=n+i32(labelRaw.b*255.0+0.5)*65536;
#endif
let coeffs=i32(uniforms.sogShCoeffCount+0.5);let u=(n-(n/64)*64)*coeffs;let v=n/64;for (var k: i32=0; k<24; k=k+1) {if (k>=coeffs) { break; }
let centroidRaw=textureLoad(sogShNCentroidsTexture,vec2<i32>(u+k,v),0);var shCoeff: vec3f;
#ifdef USE_SOG_V2
let rIdx=i32(centroidRaw.r*255.0+0.5);let gIdx=i32(centroidRaw.g*255.0+0.5);let bIdx=i32(centroidRaw.b*255.0+0.5);shCoeff.r=textureLoad(sogCodebookTexture,vec2<i32>(512+rIdx,0),0).r;shCoeff.g=textureLoad(sogCodebookTexture,vec2<i32>(512+gIdx,0),0).r;shCoeff.b=textureLoad(sogCodebookTexture,vec2<i32>(512+bIdx,0),0).r;
#else
shCoeff=mix(vec3f(uniforms.sogShnMin),vec3f(uniforms.sogShnMax),centroidRaw.rgb);
#endif
sh[k+1]=shCoeff;}
return computeColorFromSHDegree(dir,sh,1.,1.,1.,1.);
#else
return vec3f(0.,0.,0.);
#endif
}
#else
fn computeSHWeighted(splat: Splat,dir: vec3f,_so1: f32,_so2: f32,_so3: f32,_so4: f32)->vec3f
{var sh: array<vec3<f32>,25>;sh[0]=vec3f(0.,0.,0.);
#if SH_DEGREE>0
let sh00: vec4f=decompose(splat.sh0.x);let sh01: vec4f=decompose(splat.sh0.y);let sh02: vec4f=decompose(splat.sh0.z);sh[1]=vec3f(sh00.x,sh00.y,sh00.z);sh[2]=vec3f(sh00.w,sh01.x,sh01.y);sh[3]=vec3f(sh01.z,sh01.w,sh02.x);
#endif
#if SH_DEGREE>1
let sh03: vec4f=decompose(splat.sh0.w);let sh04: vec4f=decompose(splat.sh1.x);let sh05: vec4f=decompose(splat.sh1.y);sh[4]=vec3f(sh02.y,sh02.z,sh02.w);sh[5]=vec3f(sh03.x,sh03.y,sh03.z);sh[6]=vec3f(sh03.w,sh04.x,sh04.y);sh[7]=vec3f(sh04.z,sh04.w,sh05.x);sh[8]=vec3f(sh05.y,sh05.z,sh05.w);
#endif
#if SH_DEGREE>2
let sh06: vec4f=decompose(splat.sh1.z);let sh07: vec4f=decompose(splat.sh1.w);let sh08: vec4f=decompose(splat.sh2.x);let sh09: vec4f=decompose(splat.sh2.y);let sh10: vec4f=decompose(splat.sh2.z);let sh11: vec4f=decompose(splat.sh2.w);sh[9]=vec3f(sh06.x,sh06.y,sh06.z);sh[10]=vec3f(sh06.w,sh07.x,sh07.y);sh[11]=vec3f(sh07.z,sh07.w,sh08.x);sh[12]=vec3f(sh08.y,sh08.z,sh08.w);sh[13]=vec3f(sh09.x,sh09.y,sh09.z);sh[14]=vec3f(sh09.w,sh10.x,sh10.y);sh[15]=vec3f(sh10.z,sh10.w,sh11.x);
#endif
#if SH_DEGREE>3
let sh12: vec4f=decompose(splat.sh3.x);let sh13: vec4f=decompose(splat.sh3.y);let sh14: vec4f=decompose(splat.sh3.z);let sh15: vec4f=decompose(splat.sh3.w);let sh16: vec4f=decompose(splat.sh4.x);let sh17: vec4f=decompose(splat.sh4.y);sh[16]=vec3f(sh11.y,sh11.z,sh11.w);sh[17]=vec3f(sh12.x,sh12.y,sh12.z);sh[18]=vec3f(sh12.w,sh13.x,sh13.y);sh[19]=vec3f(sh13.z,sh13.w,sh14.x);sh[20]=vec3f(sh14.y,sh14.z,sh14.w);sh[21]=vec3f(sh15.x,sh15.y,sh15.z);sh[22]=vec3f(sh15.w,sh16.x,sh16.y);sh[23]=vec3f(sh16.z,sh16.w,sh17.x);sh[24]=vec3f(sh17.y,sh17.z,sh17.w);
#endif
return computeColorFromSHDegree(dir,sh,_so1,_so2,_so3,_so4);}
fn computeSH(splat: Splat,dir: vec3f)->vec3f
{
#if !defined(GS_DBG_ENABLED) || GS_DBG_SH_ORDER1==1
let _w1: f32=1.0;
#else
let _w1: f32=0.0;
#endif
#if !defined(GS_DBG_ENABLED) || GS_DBG_SH_ORDER2==1
let _w2: f32=1.0;
#else
let _w2: f32=0.0;
#endif
#if !defined(GS_DBG_ENABLED) || GS_DBG_SH_ORDER3==1
let _w3: f32=1.0;
#else
let _w3: f32=0.0;
#endif
#if !defined(GS_DBG_ENABLED) || GS_DBG_SH_ORDER4==1
let _w4: f32=1.0;
#else
let _w4: f32=0.0;
#endif
return computeSHWeighted(splat,dir,_w1,_w2,_w3,_w4);}
#endif
fn gaussianSplatting(
meshPos: vec2<f32>,
worldPos: vec3<f32>,
scale: vec2<f32>,
covA: vec3<f32>,
covB: vec3<f32>,
worldMatrix: mat4x4<f32>,
viewMatrix: mat4x4<f32>,
projectionMatrix: mat4x4<f32>,
focal: vec2f,
invViewport: vec2f,
kernelSize: f32,
minPixelSize: f32
)->vec4f {let modelView=viewMatrix*worldMatrix;let camspace=viewMatrix*vec4f(worldPos,1.0);let pos2d=projectionMatrix*camspace;let bounds=1.2*pos2d.w;if (pos2d.z<0. || pos2d.x<-bounds || pos2d.x>bounds || pos2d.y<-bounds || pos2d.y>bounds) {return vec4f(0.0,0.0,2.0,1.0);}
let isOrtho=abs(projectionMatrix[3][3]-1.0)<0.001;var cov2d=computeCov2D(covA,covB,modelView,camspace.xyz,focal,isOrtho);
#if COMPENSATION
let c00: f32=cov2d[0][0];let c11: f32=cov2d[1][1];let c01: f32=cov2d[0][1];let detOrig: f32=c00*c11-c01*c01;
#endif
cov2d[0][0]+=kernelSize;cov2d[1][1]+=kernelSize;
#if COMPENSATION
let c2d: vec3f=vec3f(cov2d[0][0],c01,cov2d[1][1]);let detBlur: f32=c2d.x*c2d.z-c2d.y*c2d.y;let compensation: f32=sqrt(max(0.,detOrig/detBlur));vertexOutputs.vColor.w*=compensation;
#endif
let mid=(cov2d[0][0]+cov2d[1][1])/2.0;let radius=length(vec2<f32>((cov2d[0][0]-cov2d[1][1])/2.0,cov2d[0][1]));let lambda1=mid+radius;let lambda2=mid-radius;if (lambda2<0.0) {return vec4f(0.0,0.0,2.0,1.0);}
if (minPixelSize>0.0) {let l1=2.0*min(sqrt(2.0*lambda1),1024.0);let l2=2.0*min(sqrt(2.0*lambda2),1024.0);if (max(l1,l2)<minPixelSize) {return vec4f(0.0,0.0,2.0,1.0);}}
let diagonalVector=normalize(vec2<f32>(cov2d[0][1],lambda1-cov2d[0][0]));let majorAxis=min(sqrt(2.0*lambda1),1024.0)*diagonalVector;let minorAxis=min(sqrt(2.0*lambda2),1024.0)*vec2<f32>(diagonalVector.y,-diagonalVector.x);
#define CUSTOM_GAUSSIAN_SPLAT_PROJECTED_SIZE
let vCenter=vec2<f32>(pos2d.x,pos2d.y);let scaleFactor=select(pos2d.w,1.0,isOrtho);return vec4f(
vCenter+((meshPos.x*majorAxis+meshPos.y*minorAxis)*invViewport*scaleFactor)*scale,
pos2d.z,
pos2d.w
);}
#if IS_COMPOUND
fn getPartWorld(partIndex: u32)->mat4x4<f32> {return uniforms.partWorld[partIndex];}
#endif
#if defined(IS_FOR_VOXELIZATION)
fn computeVoxelSplatWorldPos(rotationA: vec4f,rotationB: vec4f,rotationScale: vec4f,center: vec3f,splatWorld: mat4x4f,viewMatrix: mat4x4f,invWorldScale: mat4x4f,quadPos: vec2f)->vec4f {let splatRotation=mat3x3f(
rotationA.xyz,
vec3f(rotationA.w,rotationB.x,rotationB.y),
vec3f(rotationB.z,rotationB.w,rotationScale.x)
);let splatScale=rotationScale.yzw;let view3x3=mat3x3f(viewMatrix[0].xyz,viewMatrix[1].xyz,viewMatrix[2].xyz);let invWorldScale3x3=mat3x3f(invWorldScale[0].xyz,invWorldScale[1].xyz,invWorldScale[2].xyz);let splatWorld3x3=mat3x3f(splatWorld[0].xyz,splatWorld[1].xyz,splatWorld[2].xyz);let rotToView=view3x3*invWorldScale3x3*splatWorld3x3*splatRotation;let axisLengthInViewZ=abs(vec3f(rotToView[0][2],rotToView[1][2],rotToView[2][2]));let gaussianSplatCutoffStddev: f32=0.7071067812; 
var offsetSplatSpace: vec3f;if (axisLengthInViewZ.x>axisLengthInViewZ.y && axisLengthInViewZ.x>axisLengthInViewZ.z) {offsetSplatSpace=vec3f(0.0,quadPos.x,quadPos.y)*splatScale*gaussianSplatCutoffStddev;} else if (axisLengthInViewZ.y>axisLengthInViewZ.z) {offsetSplatSpace=vec3f(quadPos.x,0.0,quadPos.y)*splatScale*gaussianSplatCutoffStddev;} else {offsetSplatSpace=vec3f(quadPos.x,quadPos.y,0.0)*splatScale*gaussianSplatCutoffStddev;}
let vertexObjectSpace=center+splatRotation*offsetSplatSpace;return splatWorld*vec4f(vertexObjectSpace,1.0);}
#endif
`;b.IncludesShadersStoreWGSL[lr]||(b.IncludesShadersStoreWGSL[lr]=ur);var dr={name:lr,shader:ur},ei=e({gpsHiZBuildComputeShaderWGSL:()=>ri}),ti=`gpsHiZBuildComputeShader`,ni=`struct GpsHiZParams {src : vec4u,
dst : vec4u,};@group(0) @binding(0) var<storage,read_write> hiZ : array<f32>;@group(0) @binding(1) var<uniform> params : GpsHiZParams;@compute @workgroup_size(8,8,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let dstW=params.dst.y;let dstH=params.dst.z;if (gid.x>=dstW || gid.y>=dstH) {return;}
let srcW=params.src.y;let srcH=params.src.z;let sx=gid.x*2u;let sy=gid.y*2u;let sxEnd=select(min(sx+1u,srcW-1u),srcW-1u,gid.x==dstW-1u);let syEnd=select(min(sy+1u,srcH-1u),srcH-1u,gid.y==dstH-1u);let base=params.src.x;var m=0.0;for (var y=sy; y<=syEnd; y=y+1u) {let row=base+y*srcW;for (var x=sx; x<=sxEnd; x=x+1u) {m=max(m,hiZ[row+x]);}}
hiZ[params.dst.x+gid.y*dstW+gid.x]=m;}
`;b.ShadersStoreWGSL[ti]||(b.ShadersStoreWGSL[ti]=ni);var ri={name:ti,shader:ni},ii=`gaussianPointSplatting`,ai=`const GPS_DEPTH_CLEAR : u32=0xFFFFFFFFu;const GPS_DEPTH_MAX_CODE : u32=65534u;const GPS_TWO_PI : f32=6.2831853071795864;const GPS_U32_TO_UNIT : f32=2.3283064365386963e-10; 
const GPS_PARTITION_BUCKETS : u32=65536u;struct GpsUniforms {view : mat4x4f,
viewProjection : mat4x4f,
resNearFar : vec4f,
params0 : vec4f, 
focal : vec4f, 
camPosDeg : vec4f, 
depthNorm : vec4f, 
hiZInfo : vec4f, 
misc : vec4f, 
pixelMap : vec4f, 
projection : mat4x4f,
inverseProjection : mat4x4f,
projectedDepth : vec4f,};fn gpsProjectedDepth(inverseProjection : mat4x4f,ndcXY : vec2f,viewZ : f32)->vec2f {let origin=inverseProjection*vec4f(ndcXY,0.0,1.0);let direction=inverseProjection[2];let depth=(viewZ*origin.w-origin.z)/(direction.z-viewZ*direction.w);return vec2f(depth,1.0/(origin.w+depth*direction.w));}
fn gpsCov2D(covA : vec3f,covB : vec3f,modelView : mat4x4f,projection : mat4x4f,clip : vec4f,pixelScale : vec2f)->mat3x3f {let rowW=vec3f(projection[0].w,projection[1].w,projection[2].w);let rowX=vec3f(projection[0].x,projection[1].x,projection[2].x);let rowY=vec3f(projection[0].y,projection[1].y,projection[2].y);let jx=(rowX-clip.x/clip.w*rowW)*(0.5*pixelScale.x/clip.w);let jy=(rowY-clip.y/clip.w*rowW)*(0.5*pixelScale.y/clip.w);let J=mat3x3f(jx,jy,vec3f(0.0));let T=transpose(mat3x3f(modelView[0].xyz,modelView[1].xyz,modelView[2].xyz))*J;let covariance=mat3x3f(covA.x,covA.y,covA.z,covA.y,covB.x,covB.y,covA.z,covB.y,covB.z);return transpose(T)*covariance*T;}
struct GpsPart {world : mat4x4f,
vis : vec4f, 
dbg0 : vec4f, 
dbg1 : vec4f, 
dbg2 : vec4f, 
dbg3 : vec4f, 
dbg4 : vec4f, };fn gpsInverseMat3(inMatrix : mat3x3f)->mat3x3f {let a00=inMatrix[0][0]; let a01=inMatrix[0][1]; let a02=inMatrix[0][2];let a10=inMatrix[1][0]; let a11=inMatrix[1][1]; let a12=inMatrix[1][2];let a20=inMatrix[2][0]; let a21=inMatrix[2][1]; let a22=inMatrix[2][2];let b01=a22*a11-a12*a21;let b11=-a22*a10+a12*a20;let b21=a21*a10-a11*a20;let det=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,
b11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,
b21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}
struct GpsScreen {pmConicXY : vec4f,
conicZChol : vec4f,
colorOp : vec4f, 
depth : vec4u, };const GPS_FLAG_SATURATE : u32=1u; 
const GPS_FLAG_SCREEN_RECT : u32=2u;const GPS_MAX_ALPHA : f32=0.999;fn gpsPointIntensity(alpha : f32)->f32 {return -log(1.0-min(alpha,GPS_MAX_ALPHA));}
fn gpsGetPixelMean(s : GpsScreen)->vec2f { return s.pmConicXY.xy; }
fn gpsGetConic(s : GpsScreen)->vec3f { return vec3f(s.pmConicXY.z,s.pmConicXY.w,s.conicZChol.x); }
fn gpsGetChol(s : GpsScreen)->vec3f { return s.conicZChol.yzw; }
fn gpsPackRGB565(c : vec3f)->u32 {let r=u32(clamp(c.r,0.0,1.0)*31.0+0.5);let g=u32(clamp(c.g,0.0,1.0)*63.0+0.5);let b=u32(clamp(c.b,0.0,1.0)*31.0+0.5);return (r<<11u) | (g<<5u) | b;}
fn gpsUnpackRGB565(v : u32)->vec3f {return vec3f(
f32((v>>11u) & 31u)/31.0,
f32((v>>5u) & 63u)/63.0,
f32(v & 31u)/31.0
);}
fn gpsPackKey(depthKey : u32,colorKey : u32)->u32 {return (depthKey<<16u) | (colorKey & 0xFFFFu);}
fn gpsKeyColor(key : u32,mask : u32)->vec3f {return gpsUnpackRGB565((key ^ mask) & 0xFFFFu);}
fn gpsPcg(vIn : u32)->u32 {let state=vIn*747796405u+2891336453u;let word=((state>>((state>>28u)+4u)) ^ state)*277803737u;return (word>>22u) ^ word;}
fn gpsHash2(a : u32,b : u32)->u32 {return gpsPcg(a ^ gpsPcg(b));}
fn gpsUnit(state : u32)->f32 {return f32(state)*GPS_U32_TO_UNIT;}
fn gpsBoxMuller(u1 : f32,u2 : f32)->vec2f {let r=sqrt(-2.0*log(max(1e-7,u1)));let theta=GPS_TWO_PI*u2;return vec2f(r*cos(theta),r*sin(theta));}
const GPS_LI2_MAX : f32=1.6449340668482264; 
fn gpsDilog(x : f32)->f32 {var y=-6.09201442e-01;y=y*x+1.79126616e+00;y=y*x+-2.14953223e+00;y=y*x+1.26304372e+00;y=y*x+-4.59069895e-01;y=y*x+-1.87417414e-01;y=y*x+1.99603130e+00;y=y*x+5.99669467e-05;let s=1.0-x;if (s>0.0) {y+=s*log(max(s,1e-37));}
return y;}
fn gpsInvDilog(x : f32)->f32 {let t=min(x/GPS_LI2_MAX,1.0);var y=-1.27463503e+01;y=y*t+5.88993459e+01;y=y*t+-1.16025780e+02;y=y*t+1.26945827e+02;y=y*t+-8.43108826e+01;y=y*t+3.48799862e+01;y=y*t+-8.89606235e+00;y=y*t+1.38640936e+00;y=y*t+-7.80640876e-01;y=y*t+1.64841888e+00;y=y*t+-2.82836687e-05;return y;}
fn gpsCorrectedBoxMuller(u1 : f32,u2 : f32,alpha : f32)->vec2f {var a=(1.0/max(alpha,1e-37))*gpsInvDilog((1.0-u1)*gpsDilog(alpha));a=clamp(a,1e-37,1.0);let r=sqrt(max(-2.0*log(a),0.0));let theta=GPS_TWO_PI*u2;return vec2f(r*cos(theta),r*sin(theta));}
const GPS_POISSON_SMALL_MEAN : f32=12.0;fn gpsPoisson(seed : u32,lambda : f32)->u32 {let st1=gpsPcg(seed);if (lambda<GPS_POISSON_SMALL_MEAN) {let u=gpsUnit(st1);var p=exp(-lambda);var cdf=p;var k=0u;loop {if (u<cdf || (f32(k)>lambda && p<1e-7)) {break;}
k=k+1u;p=p*lambda/f32(k);cdf=cdf+p;}
return k;}
let st2=gpsPcg(st1);let w=gpsBoxMuller(gpsUnit(st1),gpsUnit(st2)).x;let w2=w*w;let w3=w2*w;let w4=w2*w2;let s=sqrt(lambda);let invS=1.0/s;let invL=1.0/lambda;var kf=lambda+s*w+(w2-1.0)/6.0;kf+=invS*(-(1.0/36.0)*w-(1.0/72.0)*w3);kf+=invL*(-(8.0/405.0)+(7.0/810.0)*w2+(1.0/270.0)*w4);return u32(max(i32(round(kf)),0));}
fn gpsGaussianValue(conic : vec3f,d : vec2f)->f32 {let power=-0.5*(conic.x*d.x*d.x+conic.z*d.y*d.y)-conic.y*d.x*d.y;return exp(power);}
`;b.IncludesShadersStoreWGSL[ii]||(b.IncludesShadersStoreWGSL[ii]=ai);var z={name:ii,shader:ai},oi=e({gpsPartitionComputeShaderWGSL:()=>ui}),si=`gpsPartitionComputeShader`,ci=`#include<gaussianPointSplatting>
@group(0) @binding(0) var<storage,read> cdf : array<u32>;@group(0) @binding(1) var<storage,read> pointCount : array<u32>;@group(0) @binding(2) var<storage,read_write> partTable : array<u32>;fn gpsFindGaussian(p : u32,count : u32)->u32 {var lo=0u;var hi=count;loop {if (lo+1u>=hi) {break;}
let mid=(lo+hi)>>1u;if (cdf[mid]<=p) {lo=mid;} else {hi=mid;}}
return lo;}
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let k=gid.x;if (k>GPS_PARTITION_BUCKETS) {return;}
let total=pointCount[0];let count=arrayLength(&cdf);if (total==0u || count==0u) {partTable[k]=0u;return;}
var pk=u32(f32(k)/f32(GPS_PARTITION_BUCKETS)*f32(total));if (pk>total-1u) {pk=total-1u;}
partTable[k]=gpsFindGaussian(pk,count);}
`;b.ShadersStoreWGSL[si]||(b.ShadersStoreWGSL[si]=ci);var li=[z];for(let e of li)b.IncludesShadersStoreWGSL[e.name]||(b.IncludesShadersStoreWGSL[e.name]=e.shader);var ui={name:si,shader:ci},di=e({gpsPreprocessComputeShaderWGSL:()=>ra}),ea=`gpsPreprocessComputeShader`,ta=`#include<gaussianPointSplatting>
#include<gaussianSplattingShared>
@group(0) @binding(0) var<storage,read> means : array<vec4f>;@group(0) @binding(1) var<storage,read> colorOpacity : array<u32>;@group(0) @binding(2) var<storage,read_write> weights : array<u32>;@group(0) @binding(3) var<storage,read_write> gsData : array<GpsScreen>;@group(0) @binding(4) var<uniform> uniforms : GpsUniforms;@group(0) @binding(5) var<storage,read> cov3d : array<u32>; 
@group(0) @binding(6) var<storage,read> sh : array<u32>; 
@group(0) @binding(7) var<storage,read> parts : array<GpsPart>; 
@group(0) @binding(8) var<storage,read> hiZ : array<f32>; 
fn gpsHiZLevelOffset(l : u32,baseW : u32,baseH : u32)->u32 {var off=0u;for (var i=0u; i<l; i=i+1u) {off+=max(1u,baseW>>i)*max(1u,baseH>>i);}
return off;}
fn gpsHiZOccluded(center : vec2f,footR : f32,viewDepth : f32)->bool {let baseW=u32(uniforms.hiZInfo.x);let baseH=u32(uniforms.hiZInfo.y);let numLevels=u32(uniforms.hiZInfo.z);let minx=i32(floor(center.x-footR));let maxx=i32(ceil(center.x+footR));let miny=i32(floor(center.y-footR));let maxy=i32(ceil(center.y+footR));let d=f32(max(maxx-minx,maxy-miny)+1);var lod=i32(ceil(log2(max(d,1.0)*0.5)));lod=clamp(lod,0,i32(numLevels)-1);let L=u32(lod);let lw=max(1u,baseW>>L);let lh=max(1u,baseH>>L);let tile=1u<<L;let off=gpsHiZLevelOffset(L,baseW,baseH);let tx0=min(u32(max(minx,0))/tile,lw-1u);let tx1=min(u32(max(maxx,0))/tile,lw-1u);let ty0=min(u32(max(miny,0))/tile,lh-1u);let ty1=min(u32(max(maxy,0))/tile,lh-1u);var zMax=0.0;for (var ty=ty0; ty<=ty1; ty=ty+1u) {let row=off+ty*lw;for (var tx=tx0; tx<=tx1; tx=tx+1u) {zMax=max(zMax,hiZ[row+tx]);}}
return zMax<viewDepth;}
#if SH_DEGREE>0
#if SH_DEGREE==1
const GPS_SH_WORDS : u32=3u; 
#elif SH_DEGREE==2
const GPS_SH_WORDS : u32=6u; 
#elif SH_DEGREE==3
const GPS_SH_WORDS : u32=12u; 
#else
const GPS_SH_WORDS : u32=18u; 
#endif
fn gpsShByte(baseWord : u32,s : u32)->f32 {let w=sh[baseWord+(s>>2u)];let b=(w>>(8u*(s & 3u))) & 0xFFu;return f32(b)*(2.0/255.0)-1.0;}
fn gpsShCoeff(baseWord : u32,j : u32)->vec3f {let s=j*3u;return vec3f(gpsShByte(baseWord,s),gpsShByte(baseWord,s+1u),gpsShByte(baseWord,s+2u));}
#if SH_DEGREE==1
const GPS_SH_DIM : u32=3u;
#elif SH_DEGREE==2
const GPS_SH_DIM : u32=8u;
#elif SH_DEGREE==3
const GPS_SH_DIM : u32=15u;
#else
const GPS_SH_DIM : u32=24u;
#endif
fn gpsEvalShDelta(g : u32,dir : vec3f,so1 : f32,so2 : f32,so3 : f32,so4 : f32)->vec3f {let base=g*GPS_SH_WORDS;var coeffs : array<vec3<f32>,25>;for (var j=0u; j<GPS_SH_DIM; j=j+1u) {coeffs[1u+j]=gpsShCoeff(base,j);}
return computeColorFromSHDegree(dir,coeffs,so1,so2,so3,so4);}
#endif
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let g=gid.y*65535u*256u+gid.x;let count=u32(uniforms.params0.x);if (g>=count) {return;}
weights[g]=0u;let mean=means[g].xyz;let partIndex=u32(means[g].w);let pdata=parts[partIndex];let partWorld=pdata.world;let near=uniforms.resNearFar.z;let far=uniforms.resNearFar.w;let worldPos=(partWorld*vec4f(mean,1.0)).xyz;let camspace=uniforms.view*vec4f(worldPos,1.0);let clip=uniforms.viewProjection*vec4f(worldPos,1.0);if (clip.w<=0.0) {return;}
let viewDepth=select(camspace.z,-camspace.z,uniforms.focal.z>0.5);let projectedDepth=(u32(uniforms.misc.w) & 2u) != 0u;if (!projectedDepth && (viewDepth<=near || (far>0.0 && viewDepth>=far))) {return;}
let ndc=clip.xyz/clip.w;if (ndc.x<-1.3 || ndc.x>1.3 || ndc.y<-1.3 || ndc.y>1.3) {return;}
let px=(ndc.x*0.5+0.5)*uniforms.pixelMap.x+uniforms.pixelMap.z;let py=(ndc.y*0.5+0.5)*uniforms.pixelMap.y+uniforms.pixelMap.w;let covFactor=bitcast<f32>(cov3d[4u*g+3u]);let p0=unpack2x16float(cov3d[4u*g+0u])*covFactor; 
let p1=unpack2x16float(cov3d[4u*g+1u])*covFactor; 
let p2=unpack2x16float(cov3d[4u*g+2u])*covFactor; 
let covA=vec3f(p0.x,p0.y,p1.x); 
let covB=vec3f(p1.y,p2.x,p2.y); 
let isOrtho=uniforms.focal.w>0.5;let modelView=uniforms.view*partWorld;var cov2d : mat3x3f;if ((u32(uniforms.misc.w) & 1u) != 0u) {cov2d=gpsCov2D(covA,covB,modelView,uniforms.projection,clip,uniforms.pixelMap.xy);} else {cov2d=computeCov2D(covA,covB,modelView,camspace.xyz,uniforms.focal.xy,isOrtho);}
cov2d=cov2d*0.25;let detOrig=cov2d[0][0]*cov2d[1][1]-cov2d[0][1]*cov2d[0][1];let kernelSize=uniforms.params0.y;cov2d[0][0]+=kernelSize;cov2d[1][1]+=kernelSize;let a=cov2d[0][0];let b=cov2d[0][1];let cc=cov2d[1][1];let det=a*cc-b*b;if (det<=0.0) {return;}
let lambda1=(a+cc)*0.5+length(vec2f((a-cc)*0.5,b));let minPixelSize=uniforms.misc.y;if (minPixelSize>0.0 && 4.0*uniforms.misc.x*sqrt(2.0*lambda1)<minPixelSize) {return;}
if (uniforms.hiZInfo.w>0.5) {let footR=3.0*sqrt(max(lambda1,0.0)); 
var nearestDepth=viewDepth;if (projectedDepth) {let low=((vec2f(px,py)-footR-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;let high=((vec2f(px,py)+footR-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;var depths=vec4f(
gpsProjectedDepth(uniforms.inverseProjection,low,camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,high,camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,vec2f(low.x,high.y),camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,vec2f(high.x,low.y),camspace.z).x);if ((u32(uniforms.misc.w) & 4u) != 0u) {depths=vec4f(1.0)-depths;}
nearestDepth=min(min(depths.x,depths.y),min(depths.z,depths.w));}
if (gpsHiZOccluded(vec2f(px,py),footR,nearestDepth)) {return;}}
let compensation=select(1.0,sqrt(max(0.0,detOrig/det)),uniforms.depthNorm.w>0.5);let invDet=1.0/det;let conic=vec3f(cc*invDet,-b*invDet,a*invDet);let chol0=sqrt(a);let chol1=b/chol0;let chol2=sqrt(max(0.0,cc-chol1*chol1));let rgba=colorOpacity[g];let baseColor=vec3f(f32(rgba & 0xFFu),f32((rgba>>8u) & 0xFFu),f32((rgba>>16u) & 0xFFu))/255.0;let baseOpacity=f32((rgba>>24u) & 0xFFu)/255.0;if (baseOpacity==0.0) {return;}
if (uniforms.depthNorm.z>0.5) {let clipMin=pdata.dbg0.xyz;let clipMax=vec3f(pdata.dbg0.w,pdata.dbg1.x,pdata.dbg1.y);if (any(worldPos<clipMin) || any(worldPos>clipMax)) {return;}
if (baseOpacity<pdata.dbg1.z || baseOpacity>pdata.dbg1.w) {return;}
let det3d=p0.x*(p1.y*p2.y-p2.x*p2.x)-p0.y*(p0.y*p2.y-p2.x*p1.x)+p1.x*(p0.y*p2.x-p1.y*p1.x);let splatSize=pow(abs(det3d),1.0/6.0);if (splatSize<pdata.dbg2.x || splatSize>pdata.dbg2.y) {return;}}
var color=baseColor*pdata.dbg3.x;var opacity=clamp(baseOpacity*pdata.vis.x*pdata.dbg2.z*compensation,0.0,1.0);let saturate=pdata.dbg2.w>0.5;
#if SH_DEGREE>0
{let worldRot=mat3x3f(partWorld[0].xyz,partWorld[1].xyz,partWorld[2].xyz);let dir=normalize(gpsInverseMat3(worldRot)*(worldPos-uniforms.camPosDeg.xyz));color+=gpsEvalShDelta(g,dir,pdata.dbg3.y,pdata.dbg3.z,pdata.dbg3.w,pdata.dbg4.x);}
#endif
let lambdaMax=gpsPointIntensity(opacity);var importance : f32;if (saturate) {importance=4.0*GPS_TWO_PI*sqrt(det)*lambdaMax*uniforms.params0.z;} else {importance=GPS_TWO_PI*sqrt(det)*gpsDilog(opacity)*uniforms.params0.z;}
let res=uniforms.resNearFar.xy;let halfExtent=sqrt(8.0*vec2f(a,cc));let rectMin=clamp(floor(vec2f(px,py)-halfExtent),vec2f(0.0),res);let rectMax=clamp(ceil(vec2f(px,py)+halfExtent),vec2f(0.0),res);let rectSize=rectMax-rectMin;let rectImportance=lambdaMax*rectSize.x*rectSize.y*uniforms.params0.z;let useRect=rectImportance<importance;let chosen=select(importance,rectImportance,useRect);if (chosen<1e-4) {return;}
let seed=gpsHash2(g,u32(uniforms.params0.w));let numPoints=gpsPoisson(gpsPcg(seed),chosen);if (numPoints==0u) {return;}
var s : GpsScreen;s.pmConicXY=vec4f(px,py,conic.x,conic.y);s.conicZChol=vec4f(conic.z,chol0,chol1,chol2);s.colorOp=vec4f(color,opacity);let dmin=uniforms.depthNorm.x;let dmax=uniforms.depthNorm.y;let dord=clamp((viewDepth-dmin)/max(dmax-dmin,1e-6),0.0,1.0);let flags=select(0u,GPS_FLAG_SATURATE,saturate) | select(0u,GPS_FLAG_SCREEN_RECT,useRect);let rmin=vec2u(rectMin);let rmax=vec2u(rectMax);let depthKey=select(u32(dord*f32(GPS_DEPTH_MAX_CODE)),bitcast<u32>(camspace.z),projectedDepth);s.depth=vec4u(depthKey,flags,rmin.x | (rmin.y<<16u),rmax.x | (rmax.y<<16u));gsData[g]=s;weights[g]=numPoints;}
`;b.ShadersStoreWGSL[ea]||(b.ShadersStoreWGSL[ea]=ta);var na=[z,cr];for(let e of na)b.IncludesShadersStoreWGSL[e.name]||(b.IncludesShadersStoreWGSL[e.name]=e.shader);var ra={name:ea,shader:ta},ia=e({gpsResolveComputeShaderWGSL:()=>ca}),aa=`gpsResolveComputeShader`,oa=`#include<gaussianPointSplatting>
struct GpsResolveParams {resolution : vec2f, 
outResolution : vec2f,
depthNorm : vec2f, 
colorMask : vec2f, 
upsample : vec4f, 
misc2 : vec4f, 
projZ : vec4f, 
inverseProjection : mat4x4f,
occlusion : vec4f, };@group(0) @binding(0) var<storage,read_write> accumBuffer : array<vec4f>;@group(0) @binding(1) var<uniform> params : GpsResolveParams;@group(0) @binding(2) var<storage,read_write> imageBuffer : array<atomic<u32>>;@group(0) @binding(3) var<storage,read_write> accumDepth : array<f32>;@group(0) @binding(4) var<storage,read_write> hiZ : array<f32>; 
@group(0) @binding(5) var<storage,read_write> accumCount : array<u32>; 
const GPS_HIZ_FAR : f32=1e30; 
@compute @workgroup_size(8,8,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let res=vec2u(params.resolution); 
if (gid.x>=res.x || gid.y>=res.y) {return;}
let idx=gid.y*res.x+gid.x; 
let raw=atomicLoad(&imageBuffer[idx]);var hitColor=vec3f(0.0,0.0,0.0);var hit=0.0;var depth=1.0;var occlVz=GPS_HIZ_FAR;var viewZ=0.0;if (raw != GPS_DEPTH_CLEAR) {hitColor=gpsKeyColor(raw,u32(params.colorMask.x))*params.colorMask.y;hit=1.0;let dq=f32(raw>>16u)/f32(GPS_DEPTH_MAX_CODE);let vz=params.depthNorm.x+dq*(params.depthNorm.y-params.depthNorm.x);occlVz=vz+(params.depthNorm.y-params.depthNorm.x)/f32(GPS_DEPTH_MAX_CODE);depth=(params.projZ.x*vz+params.projZ.z)/(params.projZ.y*vz+params.projZ.w);if (params.misc2.w>0.5) {depth=select(vz,1.0-vz,params.misc2.z>0.5);let outputPixel=vec2f(gid.xy)*params.upsample.x+params.upsample.yz+0.5;let ndcXY=outputPixel/params.outResolution*2.0-1.0;let unprojected=params.inverseProjection*vec4f(ndcXY,depth,1.0);viewZ=unprojected.z/unprojected.w;}}
if (params.occlusion.x>0.5) {hiZ[idx]=occlVz;}
atomicStore(&imageBuffer[idx],GPS_DEPTH_CLEAR);let n=u32(params.upsample.x);let outRes=vec2u(params.outResolution);let gen=u32(params.upsample.w);let premult=hitColor*hit;if (params.misc2.y>0.5) {for (var dy=0u; dy<n; dy=dy+1u) {for (var dx=0u; dx<n; dx=dx+1u) {let ox2=gid.x*n+dx;let oy2=gid.y*n+dy;if (ox2<outRes.x && oy2<outRes.y) {let oi=oy2*outRes.x+ox2;var outputDepth=depth;var outputHit=hit;if (params.misc2.w>0.5 && hit>0.5) {let ndcXY=(vec2f(f32(ox2),f32(oy2))+0.5)/params.outResolution*2.0-1.0;let projected=gpsProjectedDepth(params.inverseProjection,ndcXY,viewZ);outputDepth=projected.x;outputHit=select(0.0,hit,projected.x>=0.0 && projected.x<=1.0 && projected.y>0.0);}
accumBuffer[oi]=vec4f(hitColor*outputHit,outputHit);accumCount[oi]=(gen<<16u) | 1u;accumDepth[oi]=select(1.0,outputDepth,outputHit>0.5);}}}
return;}
let ox=select(0u,u32(params.upsample.y),n>1u);let oy=select(0u,u32(params.upsample.z),n>1u);let outX=gid.x*n+ox;let outY=gid.y*n+oy;if (outX>=outRes.x || outY>=outRes.y) {return;}
let outIdx=outY*outRes.x+outX;let packed=accumCount[outIdx];let count=select(0u,packed & 0xFFFFu,(packed>>16u)==gen);let t=select(1.0/(f32(count)+1.0),1.0,count==0u);let prev=accumBuffer[outIdx];let newRgb=mix(prev.rgb,premult,t);let newCov=mix(prev.w,hit,t);accumBuffer[outIdx]=vec4f(newRgb,newCov);accumCount[outIdx]=(gen<<16u) | min(count+1u,u32(params.misc2.x));if (hit>0.5) {accumDepth[outIdx]=depth;} else if (count==0u) {accumDepth[outIdx]=1.0;}}
`;b.ShadersStoreWGSL[aa]||(b.ShadersStoreWGSL[aa]=oa);var sa=[z];for(let e of sa)b.IncludesShadersStoreWGSL[e.name]||(b.IncludesShadersStoreWGSL[e.name]=e.shader);var ca={name:aa,shader:oa},la=`gaussianPointSplattingScan`,ua=`const GpsMaxPointCount : u32=0xFFFFFF00u;fn gpsSaturatingAdd(a : u32,b : u32)->u32 {let sum=a+b;return select(GpsMaxPointCount,sum,sum>=a && sum<=GpsMaxPointCount);}
var<workgroup> gpsScanTemp : array<u32,512>;fn gpsScanExclusive512(t : u32)->u32 {var offset=1u;for (var d=256u; d>0u; d=d>>1u) {workgroupBarrier();if (t<d) {let ai=offset*(2u*t+1u)-1u;let bi=offset*(2u*t+2u)-1u;gpsScanTemp[bi]=gpsSaturatingAdd(gpsScanTemp[bi],gpsScanTemp[ai]);}
offset=offset<<1u;}
var total=0u;if (t==0u) {total=gpsScanTemp[511];gpsScanTemp[511]=0u; }
for (var d=1u; d<512u; d=d<<1u) {offset=offset>>1u;workgroupBarrier();if (t<d) {let ai=offset*(2u*t+1u)-1u;let bi=offset*(2u*t+2u)-1u;let s=gpsScanTemp[ai];gpsScanTemp[ai]=gpsScanTemp[bi];gpsScanTemp[bi]=gpsSaturatingAdd(gpsScanTemp[bi],s);}}
workgroupBarrier();return total;}
`;b.IncludesShadersStoreWGSL[la]||(b.IncludesShadersStoreWGSL[la]=ua);var da={name:la,shader:ua},eo=e({gpsScanAddComputeShaderWGSL:()=>io}),to=`gpsScanAddComputeShader`,no=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read_write> cdf : array<u32>;@group(0) @binding(1) var<storage,read> blockSums : array<u32>;@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let i=gid.y*65535u*256u+gid.x;if (i>=arrayLength(&cdf)) {return;}
cdf[i]=gpsSaturatingAdd(cdf[i],blockSums[i/512u]);}
`;b.ShadersStoreWGSL[to]||(b.ShadersStoreWGSL[to]=no);var ro=[da];for(let e of ro)b.IncludesShadersStoreWGSL[e.name]||(b.IncludesShadersStoreWGSL[e.name]=e.shader);var io={name:to,shader:no},ao=e({gpsScanBlocksComputeShaderWGSL:()=>lo}),oo=`gpsScanBlocksComputeShader`,so=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read> weights : array<u32>;@group(0) @binding(1) var<storage,read_write> cdf : array<u32>;@group(0) @binding(2) var<storage,read_write> blockSums : array<u32>;@compute @workgroup_size(256,1,1)
fn main(@builtin(local_invocation_id) lid : vec3u,@builtin(workgroup_id) wid : vec3u) {let t=lid.x;let block=wid.y*65535u+wid.x;let base=block*512u;let n=arrayLength(&weights);let i0=base+2u*t;let i1=base+2u*t+1u;gpsScanTemp[2u*t]=select(0u,weights[i0],i0<n);gpsScanTemp[2u*t+1u]=select(0u,weights[i1],i1<n);let total=gpsScanExclusive512(t);if (t==0u) {blockSums[block]=total;}
if (i0<n) {cdf[i0]=gpsScanTemp[2u*t];}
if (i1<n) {cdf[i1]=gpsScanTemp[2u*t+1u];}}
`;b.ShadersStoreWGSL[oo]||(b.ShadersStoreWGSL[oo]=so);var co=[da];for(let e of co)b.IncludesShadersStoreWGSL[e.name]||(b.IncludesShadersStoreWGSL[e.name]=e.shader);var lo={name:oo,shader:so},uo=e({gpsScanSumsComputeShaderWGSL:()=>rs}),es=`gpsScanSumsComputeShader`,ts=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read_write> blockSums : array<u32>;@group(0) @binding(1) var<storage,read_write> pointCount : array<u32>;@group(0) @binding(2) var<storage,read_write> indirectArgs : array<u32>;var<workgroup> wgCarry : u32;var<workgroup> wgChunkTotal : u32;@compute @workgroup_size(256,1,1)
fn main(@builtin(local_invocation_id) lid : vec3u) {let t=lid.x;let n=arrayLength(&blockSums);if (t==0u) {wgCarry=0u;}
workgroupBarrier();var chunk=0u;loop {if (chunk>=n) {break;}
let i0=chunk+2u*t;let i1=chunk+2u*t+1u;gpsScanTemp[2u*t]=select(0u,blockSums[i0],i0<n);gpsScanTemp[2u*t+1u]=select(0u,blockSums[i1],i1<n);let total=gpsScanExclusive512(t);if (t==0u) {wgChunkTotal=total;}
workgroupBarrier();if (i0<n) {blockSums[i0]=gpsSaturatingAdd(gpsScanTemp[2u*t],wgCarry);}
if (i1<n) {blockSums[i1]=gpsSaturatingAdd(gpsScanTemp[2u*t+1u],wgCarry);}
workgroupBarrier();if (t==0u) {wgCarry=gpsSaturatingAdd(wgCarry,wgChunkTotal);}
workgroupBarrier();chunk=chunk+512u;}
if (t==0u) {let totalGroups=wgCarry/256u+select(0u,1u,(wgCarry % 256u) != 0u);let gx=min(totalGroups,65535u);let gy=totalGroups/65535u+select(0u,1u,(totalGroups % 65535u) != 0u);pointCount[0]=wgCarry; 
pointCount[1]=totalGroups; 
indirectArgs[0]=gx;indirectArgs[1]=gy;indirectArgs[2]=1u;}}
`;b.ShadersStoreWGSL[es]||(b.ShadersStoreWGSL[es]=ts);var ns=[da];for(let e of ns)b.IncludesShadersStoreWGSL[e.name]||(b.IncludesShadersStoreWGSL[e.name]=e.shader);var rs={name:es,shader:ts},is=e({gpsSplatComputeShaderWGSL:()=>cs}),as=`gpsSplatComputeShader`,os=`#include<gaussianPointSplatting>
@group(0) @binding(0) var<storage,read> cdf : array<u32>;@group(0) @binding(1) var<storage,read> gsData : array<GpsScreen>;@group(0) @binding(2) var<storage,read_write> imageBuffer : array<atomic<u32>>;@group(0) @binding(3) var<uniform> uniforms : GpsUniforms;@group(0) @binding(4) var<storage,read> pointCount : array<u32>;@group(0) @binding(5) var<storage,read> partTable : array<u32>; 
fn gpsFindGaussian(p : u32,loInit : u32,hiInit : u32)->u32 {var lo=loInit;var hi=hiInit;loop {if (lo+1u>=hi) {break;}
let mid=(lo+hi)>>1u;if (cdf[mid]<=p) {lo=mid;} else {hi=mid;}}
return lo;}
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let p=gid.y*65535u*256u+gid.x;let total=pointCount[0];if (p>=total) {return;}
let count=u32(uniforms.params0.x);let bucket=min(u32(max(f32(p)/f32(total)*f32(GPS_PARTITION_BUCKETS),0.0)),GPS_PARTITION_BUCKETS-1u);let loB=select(bucket-1u,0u,bucket==0u);let hiB=min(bucket+2u,GPS_PARTITION_BUCKETS);let g=gpsFindGaussian(p,partTable[loB],min(partTable[hiB]+1u,count));let s=gsData[g];let pixelMean=gpsGetPixelMean(s);let conic=gpsGetConic(s);let chol=gpsGetChol(s);let opacity=s.colorOp.w;let saturate=(s.depth.y & GPS_FLAG_SATURATE) != 0u;var st=gpsHash2(p,u32(uniforms.params0.w));st=gpsPcg(st);let u1=gpsUnit(st);st=gpsPcg(st);let u2=gpsUnit(st);var offset : vec2f;if ((s.depth.y & GPS_FLAG_SCREEN_RECT) != 0u) {let rectMin=vec2f(f32(s.depth.z & 0xFFFFu),f32(s.depth.z>>16u));let rectMax=vec2f(f32(s.depth.w & 0xFFFFu),f32(s.depth.w>>16u));offset=mix(rectMin,rectMax,vec2f(u1,u2))-pixelMean;} else {var z : vec2f;if (saturate) {let r=sqrt(u1)*2.8284271; 
let ang=GPS_TWO_PI*u2;z=vec2f(r*cos(ang),r*sin(ang));} else {z=gpsCorrectedBoxMuller(u1,u2,opacity);}
offset=vec2f(chol.x*z.x,chol.y*z.x+chol.z*z.y);}
let mahalanobis2=conic.x*offset.x*offset.x+2.0*conic.y*offset.x*offset.y+conic.z*offset.y*offset.y;if (mahalanobis2>8.0) {return;}
let pixel=floor(pixelMean+offset);let x=i32(pixel.x);let y=i32(pixel.y);let res=vec2i(vec2u(uniforms.resNearFar.xy));if (x<0 || y<0 || x>=res.x || y>=res.y) {return;}
let alpha=select(opacity*exp(-0.5*mahalanobis2),opacity,saturate);if (alpha<0.00392) { 
return;}
if ((s.depth.y & GPS_FLAG_SCREEN_RECT) != 0u) {st=gpsPcg(st);if (gpsUnit(st)*gpsPointIntensity(opacity)>=gpsPointIntensity(alpha)) {return;}}
st=gpsPcg(st);let dr=gpsUnit(st)-0.5;st=gpsPcg(st);let dg=gpsUnit(st)-0.5;st=gpsPcg(st);let db=gpsUnit(st)-0.5;let dithered=s.colorOp.rgb/uniforms.projectedDepth.z+vec3f(dr/31.0,dg/63.0,db/31.0);var depthKey=s.depth.x;if ((u32(uniforms.misc.w) & 2u) != 0u) {let ndcXY=((pixel+0.5-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;let projected=gpsProjectedDepth(uniforms.inverseProjection,ndcXY,bitcast<f32>(s.depth.x));if (!(projected.x>=0.0 && projected.x<=1.0 && projected.y>0.0)) {return;}
let ordered=select(projected.x,1.0-projected.x,(u32(uniforms.misc.w) & 4u) != 0u);let normalized=clamp((ordered-uniforms.projectedDepth.x)/max(uniforms.projectedDepth.y-uniforms.projectedDepth.x,1e-6),0.0,1.0);depthKey=u32(normalized*f32(GPS_DEPTH_MAX_CODE));}
let key=gpsPackKey(depthKey,gpsPackRGB565(dithered) ^ u32(uniforms.misc.z));let idx=u32(y)*u32(res.x)+u32(x);if (atomicLoad(&imageBuffer[idx])<=key) {return;}
atomicMin(&imageBuffer[idx],key);}
`;b.ShadersStoreWGSL[as]||(b.ShadersStoreWGSL[as]=os);var ss=[z];for(let e of ss)b.IncludesShadersStoreWGSL[e.name]||(b.IncludesShadersStoreWGSL[e.name]=e.shader);var cs={name:as,shader:os},ls={name:`splat`,extensions:{".splat":{isBinary:!0},".ply":{isBinary:!0},".spz":{isBinary:!0},".json":{isBinary:!1},".sog":{isBinary:!0}}};r();var us=256,ds=512,B=65535,ec=0xffffffff;function tc(e){let t=e.m;return t[2]!==0||t[6]!==0||t[3]!==0||t[7]!==0}function nc(e){return e<1?0:Math.ceil((e===1?3:e===2?8:e===3?15:24)*3/4)*4}var rc=class{_getMaxStorageBufferSize(){let e=0x8000000,t=this._engine.currentLimits;return t?Math.min(t.maxStorageBufferBindingSize||e,t.maxBufferSize||e):e}supportsWorkload(e,t,n,r){let i=this._getMaxStorageBufferSize();return e*Math.max(64,nc(t))<=i&&n*r*4*Float32Array.BYTES_PER_ELEMENT<=i}constructor(e){this._preprocessShDegree=-1,this._means=null,this._colorOpacity=null,this._cov3d=null,this._sh=null,this._shDegree=0,this._weights=null,this._gsData=null,this._cdf=null,this._blockSums=null,this._gaussianCount=0,this._numBlocks=0,this.pointScale=1,this.kernelSize=.3,this.minPixelSize=0,this.rightHandedSystem=!1,this.debugActive=0,this.isOrthographic=!1,this.compensation=!1,this.occlusionCulling=!1,this._imageBuffer=null,this._accumBuffer=null,this._accumDepth=null,this._accumCount=null,this._hiZ=null,this._hiZLevels=[],this._hiZBuildParams=[],this._boundHiZParams=null,this._width=0,this._height=0,this._outWidth=0,this._outHeight=0,this._upsampleN=1,this._jitterX=0,this._jitterY=0,this._view=null,this._viewProjection=null,this._projection=null,this._inverseProjection=null,this._projectedDepth=!1,this._reverseDepth=!1,this._projectedDepthSpan=new Float32Array([0,1]),this._near=.1,this._far=1e3,this._focalX=1e3,this._focalY=1e3,this._camX=0,this._camY=0,this._camZ=0,this._viewZMin=.1,this._viewZMax=1e3,this._projZ=new Float32Array([0,1,0,0]),this._frameIndex=0,this._parts=null,this._partBuffers=[],this._partUseFrames=[],this._partSlot=0,this._partCount=0,this._prevPartData=new Float32Array,this._accumGeneration=0,this._lastRenderedGeneration=-1,this._prevVp=new Float32Array(16),this._hasPrevVp=!1,this.maxAccumFrames=255,this._engine=e,this._preprocessBindings={means:{group:0,binding:0},colorOpacity:{group:0,binding:1},weights:{group:0,binding:2},gsData:{group:0,binding:3},uniforms:{group:0,binding:4},cov3d:{group:0,binding:5},sh:{group:0,binding:6},parts:{group:0,binding:7},hiZ:{group:0,binding:8}},this._scanBlocksCs=new l(`gpsScanBlocks`,e,`gpsScanBlocks`,{bindingsMapping:{weights:{group:0,binding:0},cdf:{group:0,binding:1},blockSums:{group:0,binding:2}}}),this._scanSumsCs=new l(`gpsScanSums`,e,`gpsScanSums`,{bindingsMapping:{blockSums:{group:0,binding:0},pointCount:{group:0,binding:1},indirectArgs:{group:0,binding:2}}}),this._scanAddCs=new l(`gpsScanAdd`,e,`gpsScanAdd`,{bindingsMapping:{cdf:{group:0,binding:0},blockSums:{group:0,binding:1}}}),this._partitionCs=new l(`gpsPartition`,e,`gpsPartition`,{bindingsMapping:{cdf:{group:0,binding:0},pointCount:{group:0,binding:1},partTable:{group:0,binding:2}}}),this._hiZBuildCs=new l(`gpsHiZBuild`,e,`gpsHiZBuild`,{bindingsMapping:{hiZ:{group:0,binding:0},params:{group:0,binding:1}}});let t={cdf:{group:0,binding:0},gsData:{group:0,binding:1},imageBuffer:{group:0,binding:2},uniforms:{group:0,binding:3},pointCount:{group:0,binding:4},partTable:{group:0,binding:5}};this._splatCs=new l(`gpsSplat`,e,`gpsSplat`,{bindingsMapping:t});let n={accumBuffer:{group:0,binding:0},params:{group:0,binding:1},imageBuffer:{group:0,binding:2},accumDepth:{group:0,binding:3},hiZ:{group:0,binding:4},accumCount:{group:0,binding:5}};this._resolveCs=new l(`gpsResolve`,e,`gpsResolve`,{bindingsMapping:n}),this._uniforms=new a(e),this._uniforms.addUniform(`view`,16),this._uniforms.addUniform(`viewProjection`,16),this._uniforms.addUniform(`resNearFar`,4),this._uniforms.addUniform(`params0`,4),this._uniforms.addUniform(`focal`,4),this._uniforms.addUniform(`camPosDeg`,4),this._uniforms.addUniform(`depthNorm`,4),this._uniforms.addUniform(`hiZInfo`,4),this._uniforms.addUniform(`misc`,4),this._uniforms.addUniform(`pixelMap`,4),this._uniforms.addUniform(`projection`,16),this._uniforms.addUniform(`inverseProjection`,16),this._uniforms.addUniform(`projectedDepth`,4),this._resolveParams=new a(e),this._resolveParams.addUniform(`resolution`,2),this._resolveParams.addUniform(`outResolution`,2),this._resolveParams.addUniform(`depthNorm`,2),this._resolveParams.addUniform(`colorMask`,2),this._resolveParams.addUniform(`upsample`,4),this._resolveParams.addUniform(`misc2`,4),this._resolveParams.addUniform(`projZ`,4),this._resolveParams.addUniform(`inverseProjection`,16),this._resolveParams.addUniform(`occlusion`,4),this._pointCount=new v(e,4*Uint32Array.BYTES_PER_ELEMENT),this._indirectArgs=new v(e,3*Uint32Array.BYTES_PER_ELEMENT,98),this._partition=new v(e,65537*Uint32Array.BYTES_PER_ELEMENT),this._createPreprocessCs(0),this._splatCs.setUniformBuffer(`uniforms`,this._uniforms),this._resolveCs.setUniformBuffer(`params`,this._resolveParams),this._scanSumsCs.setStorageBuffer(`pointCount`,this._pointCount),this._scanSumsCs.setStorageBuffer(`indirectArgs`,this._indirectArgs),this._partitionCs.setStorageBuffer(`pointCount`,this._pointCount),this._partitionCs.setStorageBuffer(`partTable`,this._partition),this._splatCs.setStorageBuffer(`pointCount`,this._pointCount),this._splatCs.setStorageBuffer(`partTable`,this._partition)}_createPreprocessCs(e){this._preprocessShDegree=e;let t={...this._preprocessBindings};e<=0&&delete t.sh,this._preprocessCs=new l(`gpsPreprocess`,this._engine,`gpsPreprocess`,{bindingsMapping:t,defines:[`#define SH_DEGREE `+e]}),this._preprocessCs.setUniformBuffer(`uniforms`,this._uniforms),this._parts&&this._preprocessCs.setStorageBuffer(`parts`,this._parts),this._hiZ&&this._preprocessCs.setStorageBuffer(`hiZ`,this._hiZ)}get accumBuffer(){return this._accumBuffer}get accumDepthBuffer(){return this._accumDepth}get renderedFrameCount(){return this._frameIndex}get accumulationVersion(){return this._accumGeneration}get pixelCycleLength(){return this._upsampleN*this._upsampleN}async readPointCountAsync(){let e=await this._pointCount.read(0,Uint32Array.BYTES_PER_ELEMENT);return new Uint32Array(e.buffer,e.byteOffset,1)[0]}get width(){return this._width}get height(){return this._height}get outputWidth(){return this._outWidth}get outputHeight(){return this._outHeight}get gaussianCount(){return this._gaussianCount}isReady(){return this._preprocessCs.isReady()&&this._scanBlocksCs.isReady()&&this._scanSumsCs.isReady()&&this._scanAddCs.isReady()&&this._partitionCs.isReady()&&this._splatCs.isReady()&&this._resolveCs.isReady()&&(!this.occlusionCulling||this._hiZBuildCs.isReady())}updateSplats(e,t,n,r,i,a){if(this._disposeGaussianBuffers(),this._gaussianCount=a,this._shDegree=r?i:0,this._shDegree!==this._preprocessShDegree&&this._createPreprocessCs(this._shDegree),a===0)return;this._numBlocks=Math.ceil(a/ds);let o=this._engine;this._means=new v(o,a*4*Float32Array.BYTES_PER_ELEMENT),this._means.update(e),this._cov3d=new v(o,a*4*Uint32Array.BYTES_PER_ELEMENT),this._cov3d.update(t),r&&this._shDegree>0?(this._sh=new v(o,r.byteLength),this._sh.update(r)):this._sh=new v(o,Float32Array.BYTES_PER_ELEMENT),this._colorOpacity=new v(o,a*Uint32Array.BYTES_PER_ELEMENT),this._colorOpacity.update(n),this._weights=new v(o,a*Uint32Array.BYTES_PER_ELEMENT),this._cdf=new v(o,a*Uint32Array.BYTES_PER_ELEMENT),this._blockSums=new v(o,this._numBlocks*Uint32Array.BYTES_PER_ELEMENT),this._gsData=new v(o,a*64),this._preprocessCs.setStorageBuffer(`means`,this._means),this._preprocessCs.setStorageBuffer(`colorOpacity`,this._colorOpacity),this._preprocessCs.setStorageBuffer(`weights`,this._weights),this._preprocessCs.setStorageBuffer(`gsData`,this._gsData),this._preprocessCs.setStorageBuffer(`cov3d`,this._cov3d),this._shDegree>0&&this._preprocessCs.setStorageBuffer(`sh`,this._sh),this._scanBlocksCs.setStorageBuffer(`weights`,this._weights),this._scanBlocksCs.setStorageBuffer(`cdf`,this._cdf),this._scanBlocksCs.setStorageBuffer(`blockSums`,this._blockSums),this._scanSumsCs.setStorageBuffer(`blockSums`,this._blockSums),this._scanAddCs.setStorageBuffer(`cdf`,this._cdf),this._scanAddCs.setStorageBuffer(`blockSums`,this._blockSums),this._partitionCs.setStorageBuffer(`cdf`,this._cdf),this._splatCs.setStorageBuffer(`cdf`,this._cdf),this._splatCs.setStorageBuffer(`gsData`,this._gsData),this.resetAccumulation()}resetAccumulation(){this._accumGeneration=this._accumGeneration+1&65535}setCamera(e,t,n,r,i,a,o,s,c,l,u){this._view=e,this._viewProjection=t,this._near=n,this._far=r,this._focalX=i,this._focalY=a,this._camX=o,this._camY=s,this._camZ=c,this._viewZMin=l,this._viewZMax=u}setProjectionZ(e,t,n,r){this._projZ[0]=e,this._projZ[1]=t,this._projZ[2]=n,this._projZ[3]=r,this._projection=null,this._inverseProjection=null,this._projectedDepth=!1}setProjectionMatrix(e,t,n=!1){let r=e.m;this.setProjectionZ(r[10],r[11],r[14],r[15]),this._projection=e,this._inverseProjection=t,this._projectedDepth=tc(e),this._reverseDepth=n}_getProjectedDepthSpan(e=1,t=1){let n=this._inverseProjection.m,r=this.rightHandedSystem?-1:1,i=r*this._viewZMin,a=r*this._viewZMax;if((n[10]-i*n[11])*(n[10]-a*n[11])<=0)return this._projectedDepthSpan[0]=0,this._projectedDepthSpan[1]=1,this._projectedDepthSpan;let o=1,s=0;for(let r=0;r<8;r++){let c=r&1?e:-1,l=r&2?t:-1,u=r&4?a:i,d=(u*(n[3]*c+n[7]*l+n[15])-(n[2]*c+n[6]*l+n[14]))/(n[10]-u*n[11]),f=Math.max(0,Math.min(1,this._reverseDepth?1-d:d));o=Math.min(o,f),s=Math.max(s,f)}return this._projectedDepthSpan[0]=o,this._projectedDepthSpan[1]=Math.max(o+1e-6,s),this._projectedDepthSpan}_matchesPartData(e,t){let n=t*40;if(!this._parts||this._partCount!==t||this._prevPartData.length!==n)return!1;for(let t=0;t<n;t++)if(this._prevPartData[t]!==e[t])return!1;return!0}setPartData(e,t){let n=this._engine,r=t*40,i=!this._matchesPartData(e,t);this._partCount!==t&&(this._disposePartBuffers(),this._partCount=t);let a=n.frameId;if(!i)this._parts&&(this._partUseFrames[this._partSlot]=a);else{if(this._prevPartData.length!==r&&(this._prevPartData=new Float32Array(r)),this._prevPartData.set(e),this.resetAccumulation(),!this._parts||this._partUseFrames[this._partSlot]===a){let e=0;for(;e<this._partBuffers.length&&this._partUseFrames[e]===a;)e++;e===this._partBuffers.length&&(this._partBuffers.push(new v(n,r*Float32Array.BYTES_PER_ELEMENT)),this._partUseFrames.push(-1)),this._partSlot=e,this._parts=this._partBuffers[e],this._preprocessCs.setStorageBuffer(`parts`,this._parts)}this._partUseFrames[this._partSlot]=a,this._parts.update(e)}}_disposePartBuffers(){for(let e of this._partBuffers)e.dispose();this._partBuffers.length=0,this._partUseFrames.length=0,this._partSlot=0,this._parts=null}_ensurePixelBuffers(e,t,n,r){let i=this._engine,o=e!==this._width||t!==this._height||!this._imageBuffer,s=n!==this._outWidth||r!==this._outHeight||!this._accumBuffer;if(o){this._width=e,this._height=t;let n=e*t;this._imageBuffer?.dispose(),this._imageBuffer=new v(i,n*Uint32Array.BYTES_PER_ELEMENT);let r=new Uint32Array(n);r.fill(ec),this._imageBuffer.update(r),this._splatCs.setStorageBuffer(`imageBuffer`,this._imageBuffer),this._resolveCs.setStorageBuffer(`imageBuffer`,this._imageBuffer)}if(!this._hiZ||this.occlusionCulling!==this._hiZLevels.length>0||this.occlusionCulling&&o){this._hiZLevels=[];let n=1;if(this.occlusionCulling){n=0;let r=Math.floor(Math.log2(Math.max(e,t)))+1;for(let i=0;i<r;i++){let r=Math.max(1,e>>i),a=Math.max(1,t>>i);this._hiZLevels.push({offset:n,w:r,h:a}),n+=r*a}}this._hiZ?.dispose(),this._hiZ=new v(i,n*Float32Array.BYTES_PER_ELEMENT),this._hiZ.update(new Float32Array(n).fill(1e30)),this._preprocessCs.setStorageBuffer(`hiZ`,this._hiZ),this._resolveCs.setStorageBuffer(`hiZ`,this._hiZ),this._hiZBuildCs.setStorageBuffer(`hiZ`,this._hiZ);for(let e of this._hiZBuildParams)e.dispose();this._hiZBuildParams=[],this._boundHiZParams=null;for(let e=1;e<this._hiZLevels.length;e++){let t=this._hiZLevels[e-1],n=this._hiZLevels[e],r=new a(i);r.addUniform(`src`,4),r.addUniform(`dst`,4),r.updateUInt4(`src`,t.offset,t.w,t.h,0),r.updateUInt4(`dst`,n.offset,n.w,n.h,0),r.update(),this._hiZBuildParams.push(r)}}if(s){this._outWidth=n,this._outHeight=r;let e=n*r;this._accumBuffer?.dispose(),this._accumBuffer=new v(i,e*4*Float32Array.BYTES_PER_ELEMENT),this._accumDepth?.dispose(),this._accumDepth=new v(i,e*Float32Array.BYTES_PER_ELEMENT),this._accumCount?.dispose(),this._accumCount=new v(i,e*Uint32Array.BYTES_PER_ELEMENT),this._resolveCs.setStorageBuffer(`accumBuffer`,this._accumBuffer),this._resolveCs.setStorageBuffer(`accumDepth`,this._accumDepth),this._resolveCs.setStorageBuffer(`accumCount`,this._accumCount),this.resetAccumulation()}}renderToBuffer(e,t,n=e,r=t,i=1,a=0,o=0){if(e<=0||t<=0||n<=0||r<=0||(this._upsampleN=Math.max(1,Math.round(i)),this._jitterX=a,this._jitterY=o,this._ensurePixelBuffers(e,t,n,r),this._gaussianCount===0||!this._parts||!this._view||!this._viewProjection||!this.isReady()))return!1;let s=this._viewProjection.m,c=!this._hasPrevVp;for(let e=0;e<16;e++)if(Math.abs(s[e]-this._prevVp[e])>1e-5){c=!0;break}c&&(this.resetAccumulation(),this._prevVp.set(s),this._hasPrevVp=!0);let l=this._accumGeneration!==this._lastRenderedGeneration;this._lastRenderedGeneration=this._accumGeneration;let u=this._upsampleN,d=(u/2-this._jitterX-.5)/u,f=(u/2-this._jitterY-.5)/u,p=Math.imul(this._frameIndex+1,0x9e3779b1)>>>16&65535,m=this._shDegree>0?8:1;this._uniforms.updateMatrix(`view`,this._view),this._uniforms.updateMatrix(`viewProjection`,this._viewProjection),this._uniforms.updateFloat4(`resNearFar`,e,t,this._near,this._far),this._uniforms.updateFloat4(`params0`,this._gaussianCount,this.kernelSize*.25/(u*u),this.pointScale,this._frameIndex%65536),this._uniforms.updateFloat4(`focal`,this._focalX,this._focalY,+!!this.rightHandedSystem,+!!this.isOrthographic),this._uniforms.updateFloat4(`camPosDeg`,this._camX,this._camY,this._camZ,this._shDegree),this._uniforms.updateFloat4(`depthNorm`,this._viewZMin,this._viewZMax,this.debugActive,+!!this.compensation),this._uniforms.updateFloat4(`hiZInfo`,e,t,this._hiZLevels.length,this.occlusionCulling&&!l?1:0);let h=+!!this._projection|(this._projectedDepth?2:0)|(this._reverseDepth?4:0),g=this._projectedDepth?this._getProjectedDepthSpan(Math.max(1,2*e*u/this._outWidth-1),Math.max(1,2*t*u/this._outHeight-1)):null;this._uniforms.updateFloat4(`misc`,u,this.minPixelSize,p,h),this._uniforms.updateFloat4(`pixelMap`,this._outWidth/u,this._outHeight/u,d,f),this._projection&&this._inverseProjection&&(this._uniforms.updateMatrix(`projection`,this._projection),this._uniforms.updateMatrix(`inverseProjection`,this._inverseProjection)),this._uniforms.updateFloat4(`projectedDepth`,g?.[0]??0,g?.[1]??1,m,0),this._uniforms.update(),this._resolveParams.updateFloat2(`resolution`,e,t),this._resolveParams.updateFloat2(`outResolution`,this._outWidth,this._outHeight),this._resolveParams.updateFloat2(`depthNorm`,g?.[0]??this._viewZMin,g?.[1]??this._viewZMax),this._resolveParams.updateFloat2(`colorMask`,p,m),this._resolveParams.updateFloat4(`upsample`,u,this._jitterX,this._jitterY,this._accumGeneration),this._resolveParams.updateFloat4(`misc2`,Math.max(1,Math.min(65535,Math.floor(this.maxAccumFrames))),+!!l,+!!this._reverseDepth,+!!this._projectedDepth);let _=this.rightHandedSystem?-1:1;this._resolveParams.updateFloat4(`projZ`,this._projZ[0]*_,this._projZ[1]*_,this._projZ[2],this._projZ[3]),this._inverseProjection&&this._resolveParams.updateMatrix(`inverseProjection`,this._inverseProjection),this._resolveParams.updateFloat4(`occlusion`,+!!this.occlusionCulling,0,0,0),this._resolveParams.update();let v=Math.ceil(this._gaussianCount/us);if(this._partUseFrames[this._partSlot]=this._engine.frameId,this._preprocessCs.dispatch(Math.min(v,B),Math.ceil(v/B),1),this._scanBlocksCs.dispatch(Math.min(this._numBlocks,B),Math.ceil(this._numBlocks/B),1),this._scanSumsCs.dispatch(1,1,1),this._scanAddCs.dispatch(Math.min(v,B),Math.ceil(v/B),1),this._partitionCs.dispatch(Math.ceil(65537/us),1,1),this._splatCs.dispatchIndirect(this._indirectArgs),this._resolveCs.dispatch(Math.ceil(e/8),Math.ceil(t/8),1),this.occlusionCulling)for(let e=1;e<this._hiZLevels.length;e++){let t=this._hiZLevels[e],n=this._hiZBuildParams[e-1];n!==this._boundHiZParams&&(this._hiZBuildCs.setUniformBuffer(`params`,n),this._boundHiZParams=n),this._hiZBuildCs.dispatch(Math.ceil(t.w/8),Math.ceil(t.h/8),1)}return this._frameIndex++,!0}_disposeGaussianBuffers(){this._means?.dispose(),this._colorOpacity?.dispose(),this._cov3d?.dispose(),this._sh?.dispose(),this._weights?.dispose(),this._gsData?.dispose(),this._cdf?.dispose(),this._blockSums?.dispose(),this._means=null,this._colorOpacity=null,this._cov3d=null,this._sh=null,this._weights=null,this._gsData=null,this._cdf=null,this._blockSums=null,this._gaussianCount=0,this._numBlocks=0}dispose(){this._disposeGaussianBuffers(),this._imageBuffer?.dispose(),this._accumBuffer?.dispose(),this._accumDepth?.dispose(),this._accumCount?.dispose(),this._accumDepth=null,this._imageBuffer=null,this._accumBuffer=null,this._accumCount=null,this._hiZ?.dispose(),this._hiZ=null,this._hiZLevels=[];for(let e of this._hiZBuildParams)e.dispose();this._hiZBuildParams=[],this._boundHiZParams=null,this._disposePartBuffers(),this._partCount=0,this._pointCount.dispose(),this._indirectArgs.dispose(),this._partition.dispose(),this._uniforms.dispose(),this._resolveParams.dispose(),this._width=0,this._height=0,this._outWidth=0,this._outHeight=0}},ic=class extends d{constructor(e,t){super(e,t,{vertex:`gaussianPointSplattingBlit`,fragment:`gaussianPointSplattingBlit`},{attributes:[`position`],uniforms:[`resolution`,`projZ`,`inverseProjection`,`useInverseProjection`,`logarithmicDepthConstant`],storageBuffers:[`accumBuffer`,`accumDepth`],shaderLanguage:1,needAlphaBlending:!0}),this._resolution=new ce,this._projZ=new m,this.backFaceCulling=!1,this.alphaMode=7,this.setFloat(`logarithmicDepthConstant`,0),this.setFloat(`useInverseProjection`,0)}setAccumBuffer(e){this.setStorageBuffer(`accumBuffer`,e)}setAccumDepthBuffer(e){this.setStorageBuffer(`accumDepth`,e)}setResolution(e,t){this.setVector2(`resolution`,this._resolution.set(e,t))}setProjectionZ(e,t,n,r){this.setVector4(`projZ`,this._projZ.set(e,t,n,r)),this.setFloat(`useInverseProjection`,0)}setInverseProjection(e){this.setMatrix(`inverseProjection`,e),this.setFloat(`useInverseProjection`,1)}setLogarithmicDepthConstant(e){this.setFloat(`logarithmicDepthConstant`,e)}},ac=class extends d{constructor(e,t){super(e,t,{vertex:`gaussianPointSplattingBlit`,fragment:`gaussianPointSplattingDepthBlit`},{attributes:[`position`],uniforms:[`resolution`,`depthValues`,`projZ`,`inverseProjection`,`useInverseProjection`,`reverseDepth`],storageBuffers:[`accumBuffer`,`accumDepth`],shaderLanguage:1,needAlphaBlending:!1}),this._resolution=new ce,this._projZ=new m,this._depthValues=new ce,this.backFaceCulling=!1,this.alphaMode=0,this.forceDepthWrite=!0,this.setFloat(`useInverseProjection`,0)}setAccumBuffer(e){this.setStorageBuffer(`accumBuffer`,e)}setAccumDepthBuffer(e){this.setStorageBuffer(`accumDepth`,e)}setResolution(e,t){this.setVector2(`resolution`,this._resolution.set(e,t))}setProjectionZ(e,t,n,r){this.setVector4(`projZ`,this._projZ.set(e,t,n,r)),this.setFloat(`useInverseProjection`,0)}setInverseProjection(e){this.setMatrix(`inverseProjection`,e),this.setFloat(`useInverseProjection`,1)}setDepthValues(e,t){this.setVector2(`depthValues`,this._depthValues.set(e,t))}setReverseDepth(e){this.setFloat(`reverseDepth`,+!!e)}},oc=class extends _{constructor(){super(...arguments),this.GS_DBG_ENABLED=!1,this.GS_DBG_CLIP=0,this.GS_DBG_CULL_OPACITY=0,this.GS_DBG_CULL_SIZE=0,this.GS_DBG_OPACITY_SCALE=0,this.GS_DBG_OPACITY_SATURATE=0,this.GS_DBG_SH_DC=1,this.GS_DBG_SH_ORDER1=1,this.GS_DBG_SH_ORDER2=1,this.GS_DBG_SH_ORDER3=1,this.GS_DBG_SH_ORDER4=1}},sc=10,V=class extends C{constructor(e){super(e,`GaussianSplattingDebug`,200,new oc,!0,!0),this._clippingBox=null,this._opacityCulling=null,this._sizeCulling=null,this._opacityScale=1,this._opacitySaturate=!1,this._shDc=!0,this._shOrder1=!0,this._shOrder2=!0,this._shOrder3=!0,this._shOrder4=!0,this._partCount=0,this._partClippingBoxes=[],this._partOpacityCullings=[],this._partSizeCullings=[],this._partOpacityScales=[],this._partOpacitySaturates=[],this._partShDcs=[],this._partShOrder1s=[],this._partShOrder2s=[],this._partShOrder3s=[],this._partShOrder4s=[],this._dbgPartDataTexture=null,this._partOpacityRangeScales=[],this._textureDirty=!1,this._maxPartCount=0,this._resolvedPartData=null,this._mutableValuesSnapshot=null,this._partArrays=[this._partClippingBoxes,this._partOpacityCullings,this._partSizeCullings,this._partOpacityScales,this._partOpacitySaturates,this._partShDcs,this._partShOrder1s,this._partShOrder2s,this._partShOrder3s,this._partShOrder4s]}get isDebugActive(){return this._isAnyFeatureActive()}getResolvedPartData(e,t,n){this._maxPartCount||=ue(t),this._syncPartOpacityRangeScales(n??null,e);let r=this._refreshMutableValuesSnapshot(e);return(!this._resolvedPartData||this._resolvedPartData.partCount!==e||r)&&(this._resolvedPartData={partCount:e,data:this._buildTextureData(e),maxPartCount:this._maxPartCount}),this._resolvedPartData}_refreshMutableValuesSnapshot(e){let t=e+1,n=this._mutableValuesSnapshot,r=!1;n&&n.length===t*sc||(n=new Float64Array(t*sc),this._mutableValuesSnapshot=n,r=!0);for(let i=0;i<t;i++){let t=i*sc,a=i<e?this._partClippingBoxes[i]??this._clippingBox:this._clippingBox;this._diffMutableValue(n,t,a?a.min.x:0)&&(r=!0),this._diffMutableValue(n,t+1,a?a.min.y:0)&&(r=!0),this._diffMutableValue(n,t+2,a?a.min.z:0)&&(r=!0),this._diffMutableValue(n,t+3,a?a.max.x:0)&&(r=!0),this._diffMutableValue(n,t+4,a?a.max.y:0)&&(r=!0),this._diffMutableValue(n,t+5,a?a.max.z:0)&&(r=!0);let o=i<e?this._partOpacityCullings[i]??this._opacityCulling:this._opacityCulling;this._diffMutableValue(n,t+6,o?o.min:0)&&(r=!0),this._diffMutableValue(n,t+7,o?o.max:0)&&(r=!0);let s=i<e?this._partSizeCullings[i]??this._sizeCulling:this._sizeCulling;this._diffMutableValue(n,t+8,s?s.min:0)&&(r=!0),this._diffMutableValue(n,t+9,s?s.max:0)&&(r=!0)}return r}_diffMutableValue(e,t,n){return e[t]!==n&&(e[t]=n,!0)}_isAnyFeatureActive(){return this._clippingBox!==null||this._opacityCulling!==null||this._sizeCulling!==null||this._opacityScale!==1||this._opacitySaturate||!this._shDc||!this._shOrder1||!this._shOrder2||!this._shOrder3||!this._shOrder4||this._partClippingBoxes.some(e=>e!==null)||this._partOpacityCullings.some(e=>e!==null)||this._partSizeCullings.some(e=>e!==null)||this._partOpacityScales.some(e=>e!==null)||this._partOpacitySaturates.some(e=>e!==null)||this._partShDcs.some(e=>e!==null)||this._partShOrder1s.some(e=>e!==null)||this._partShOrder2s.some(e=>e!==null)||this._partShOrder3s.some(e=>e!==null)||this._partShOrder4s.some(e=>e!==null)}_markDirty(){this.markAllDefinesAsDirty(),this._textureDirty=!0,this._resolvedPartData=null}get partCount(){return this._partCount}set partCount(e){this._partCount!==e&&(this._partCount=e,this._markDirty())}setPartOptions(e,t){this._partCount===0?i.Error(`GaussianSplattingDebugMaterialPlugin.setPartOptions: called on a non-compound mesh. partCount is 0.`):(t.clippingBox!==void 0&&(this._partClippingBoxes[e]=t.clippingBox),t.opacityCulling!==void 0&&(this._partOpacityCullings[e]=t.opacityCulling),t.sizeCulling!==void 0&&(this._partSizeCullings[e]=t.sizeCulling),t.opacityScale!==void 0&&(this._partOpacityScales[e]=t.opacityScale),t.opacitySaturate!==void 0&&(this._partOpacitySaturates[e]=t.opacitySaturate),t.shDc!==void 0&&(this._partShDcs[e]=t.shDc),t.shOrder1!==void 0&&(this._partShOrder1s[e]=t.shOrder1),t.shOrder2!==void 0&&(this._partShOrder2s[e]=t.shOrder2),t.shOrder3!==void 0&&(this._partShOrder3s[e]=t.shOrder3),t.shOrder4!==void 0&&(this._partShOrder4s[e]=t.shOrder4),this._markDirty())}clearPartOptions(e){this._partClippingBoxes[e]=null,this._partOpacityCullings[e]=null,this._partSizeCullings[e]=null,this._partOpacityScales[e]=null,this._partOpacitySaturates[e]=null,this._partShDcs[e]=null,this._partShOrder1s[e]=null,this._partShOrder2s[e]=null,this._partShOrder3s[e]=null,this._partShOrder4s[e]=null,this._markDirty()}shiftPartOptions(e){for(let t of this._partArrays)e<t.length&&t.splice(e,1);this._markDirty()}get clippingBox(){return this._clippingBox}set clippingBox(e){this._clippingBox=e,this._markDirty()}get opacityCulling(){return this._opacityCulling}set opacityCulling(e){this._opacityCulling=e,this._markDirty()}get sizeCulling(){return this._sizeCulling}set sizeCulling(e){this._sizeCulling=e,this._markDirty()}get opacityScale(){return this._opacityScale}set opacityScale(e){this._opacityScale=e,this._markDirty()}get opacitySaturate(){return this._opacitySaturate}set opacitySaturate(e){this._opacitySaturate=e,this._markDirty()}get shDc(){return this._shDc}set shDc(e){this._shDc=e,this._markDirty()}get shOrder1(){return this._shOrder1}set shOrder1(e){this._shOrder1=e,this._markDirty()}get shOrder2(){return this._shOrder2}set shOrder2(e){this._shOrder2=e,this._markDirty()}get shOrder3(){return this._shOrder3}set shOrder3(e){this._shOrder3=e,this._markDirty()}get shOrder4(){return this._shOrder4}set shOrder4(e){this._shOrder4=e,this._markDirty()}getSamplers(e){e.push(`dbgPartData`)}getClassName(){return`GaussianSplattingDebugMaterialPlugin`}isCompatible(e){switch(e){case 0:case 1:return!0;default:return!1}}isReadyForSubMesh(e,t,n,r){return!0}prepareDefines(e){e.GS_DBG_ENABLED=this._isAnyFeatureActive(),e.GS_DBG_CLIP=this._clippingBox!==null||this._partClippingBoxes.some(e=>e!==null)?1:0,e.GS_DBG_CULL_OPACITY=this._opacityCulling!==null||this._partOpacityCullings.some(e=>e!==null)?1:0,e.GS_DBG_CULL_SIZE=this._sizeCulling!==null||this._partSizeCullings.some(e=>e!==null)?1:0,e.GS_DBG_OPACITY_SCALE=this._opacityScale!==1||this._partOpacityScales.some(e=>e!==null)?1:0,e.GS_DBG_OPACITY_SATURATE=this._opacitySaturate||this._partOpacitySaturates.some(e=>e!==null)?1:0,e.GS_DBG_SH_DC=!this._shDc||this._partShDcs.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER1=!this._shOrder1||this._partShOrder1s.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER2=!this._shOrder2||this._partShOrder2s.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER3=!this._shOrder3||this._partShOrder3s.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER4=!this._shOrder4||this._partShOrder4s.some(e=>e!==null)?0:1}getCustomCode(e,t=0){return t===1?this._getCustomCodeWGSL(e):this._getCustomCodeGLSL(e)}_getCustomCodeGLSL(e){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
uniform vec3 dbgClipMin;
uniform vec3 dbgClipMax;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
uniform float dbgMinOpacity;
uniform float dbgMaxOpacity;
 uniform float dbgSplatOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
uniform float dbgMinSize;
uniform float dbgMaxSize;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
uniform float dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
uniform sampler2D dbgPartData;
${L(0)}
#endif
`,CUSTOM_VERTEX_UPDATE:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
    if (worldPos.x < dbgClipMin.x || worldPos.x > dbgClipMax.x ||
        worldPos.y < dbgClipMin.y || worldPos.y > dbgClipMax.y ||
        worldPos.z < dbgClipMin.z || worldPos.z > dbgClipMax.z) {
        scale = vec2(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
    if (splat.color.w * dbgSplatOpacityScale < dbgMinOpacity || splat.color.w * dbgSplatOpacityScale > dbgMaxOpacity) {
        scale = vec2(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
    {
        float _d0 = splat.covA.x; float _d1 = splat.covA.y; float _d2 = splat.covA.z;
        float _d3 = splat.covA.w; float _d4 = splat.covB.x; float _d5 = splat.covB.y;
        float _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
        float _sz = pow(abs(_det), 1.0/6.0);
        if (_sz < dbgMinSize || _sz > dbgMaxSize) {
            scale = vec2(0.0);
        }
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
    vColor.w *= dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    {
        int _pIdx = int(splat.partIndex);
        vPartIndex = float(splat.partIndex);
        vec4 _row0 = texelFetch(dbgPartData, ivec2(_pIdx, 0), 0);
        vec4 _row1 = texelFetch(dbgPartData, ivec2(_pIdx, 1), 0);
        vec4 _row2 = texelFetch(dbgPartData, ivec2(_pIdx, 2), 0);
        vec3 _clipMin = _row0.xyz;
        vec3 _clipMax = vec3(_row0.w, _row1.xy);
        float _minOp = _row1.z;
        float _maxOp = _row1.w;
        float _minSz = _row2.x;
        float _maxSz = _row2.y;
        float _opSc  = _row2.z;
        #if GS_DBG_CLIP == 1
        if (worldPos.x < _clipMin.x || worldPos.x > _clipMax.x ||
            worldPos.y < _clipMin.y || worldPos.y > _clipMax.y ||
            worldPos.z < _clipMin.z || worldPos.z > _clipMax.z) {
            scale = vec2(0.0);
        }
        #endif
        #if GS_DBG_CULL_OPACITY == 1
        if (splat.color.w < _minOp || splat.color.w > _maxOp) {
            scale = vec2(0.0);
        }
        #endif
        #if GS_DBG_CULL_SIZE == 1
        {
            float _d0 = splat.covA.x; float _d1 = splat.covA.y; float _d2 = splat.covA.z;
            float _d3 = splat.covA.w; float _d4 = splat.covB.x; float _d5 = splat.covB.y;
            float _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
            float _sz = pow(abs(_det), 1.0/6.0);
            if (_sz < _minSz || _sz > _maxSz) {
                scale = vec2(0.0);
            }
        }
        #endif
        #if GS_DBG_OPACITY_SCALE == 1
        vColor.w *= _opSc;
        #endif
    }
#endif
`}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
uniform sampler2D dbgPartData;
${L(0)}
#endif
`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    if (texelFetch(dbgPartData, ivec2(int(vPartIndex + 0.5), 2), 0).w > 0.5) { finalColor.a = min(vColor.a, 1.0); }
#elif defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SATURATE == 1
    finalColor.a = min(vColor.a, 1.0);
#endif
`}:null}_getCustomCodeWGSL(e){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
uniform dbgClipMin: vec3f;
uniform dbgClipMax: vec3f;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
uniform dbgMinOpacity: f32;
uniform dbgMaxOpacity: f32;
 uniform dbgSplatOpacityScale: f32;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
uniform dbgMinSize: f32;
uniform dbgMaxSize: f32;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
uniform dbgOpacityScale: f32;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
var dbgPartData: texture_2d<f32>;
${L(1)}
#endif
`,CUSTOM_VERTEX_UPDATE:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
    if (worldPos.x < uniforms.dbgClipMin.x || worldPos.x > uniforms.dbgClipMax.x ||
        worldPos.y < uniforms.dbgClipMin.y || worldPos.y > uniforms.dbgClipMax.y ||
        worldPos.z < uniforms.dbgClipMin.z || worldPos.z > uniforms.dbgClipMax.z) {
        scale = vec2f(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
    if (splat.color.w * uniforms.dbgSplatOpacityScale < uniforms.dbgMinOpacity || splat.color.w * uniforms.dbgSplatOpacityScale > uniforms.dbgMaxOpacity) {
        scale = vec2f(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
    {
        let _d0 = splat.covA.x; let _d1 = splat.covA.y; let _d2 = splat.covA.z;
        let _d3 = splat.covA.w; let _d4 = splat.covB.x; let _d5 = splat.covB.y;
        let _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
        let _sz = pow(abs(_det), 1.0/6.0);
        if (_sz < uniforms.dbgMinSize || _sz > uniforms.dbgMaxSize) {
            scale = vec2f(0.0);
        }
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
    vertexOutputs.vColor.w *= uniforms.dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    {
        let _pIdx = i32(splat.partIndex);
        vertexOutputs.vPartIndex = f32(splat.partIndex);
        let _row0 = textureLoad(dbgPartData, vec2i(_pIdx, 0), 0);
        let _row1 = textureLoad(dbgPartData, vec2i(_pIdx, 1), 0);
        let _row2 = textureLoad(dbgPartData, vec2i(_pIdx, 2), 0);
        let _clipMin = _row0.xyz;
        let _clipMax = vec3f(_row0.w, _row1.xy);
        let _minOp = _row1.z;
        let _maxOp = _row1.w;
        let _minSz = _row2.x;
        let _maxSz = _row2.y;
        let _opSc  = _row2.z;
        #if GS_DBG_CLIP == 1
        if (worldPos.x < _clipMin.x || worldPos.x > _clipMax.x ||
            worldPos.y < _clipMin.y || worldPos.y > _clipMax.y ||
            worldPos.z < _clipMin.z || worldPos.z > _clipMax.z) {
            scale = vec2f(0.0);
        }
        #endif
        #if GS_DBG_CULL_OPACITY == 1
        if (splat.color.w < _minOp || splat.color.w > _maxOp) {
            scale = vec2f(0.0);
        }
        #endif
        #if GS_DBG_CULL_SIZE == 1
        {
            let _d0 = splat.covA.x; let _d1 = splat.covA.y; let _d2 = splat.covA.z;
            let _d3 = splat.covA.w; let _d4 = splat.covB.x; let _d5 = splat.covB.y;
            let _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
            let _sz = pow(abs(_det), 1.0/6.0);
            if (_sz < _minSz || _sz > _maxSz) {
                scale = vec2f(0.0);
            }
        }
        #endif
        #if GS_DBG_OPACITY_SCALE == 1
        vertexOutputs.vColor.w *= _opSc;
        #endif
    }
#endif
`}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
var dbgPartData: texture_2d<f32>;
${L(1)}
#endif
`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    if (textureLoad(dbgPartData, vec2i(i32(fragmentInputs.vPartIndex + 0.5), 2), 0).w > 0.5) {
        let _gsdbgA: f32 = -dot(fragmentInputs.vPosition, fragmentInputs.vPosition);
        if (_gsdbgA > -4.0) { finalColor.a = min(fragmentInputs.vColor.a, 1.0); }
    }
#elif defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SATURATE == 1
    {
        let _gsdbgA: f32 = -dot(fragmentInputs.vPosition, fragmentInputs.vPosition);
        if (_gsdbgA > -4.0) {
            finalColor.a = min(fragmentInputs.vColor.a, 1.0);
        }
    }
#endif
`}:null}getUniforms(){return{externalUniforms:[`dbgClipMin`,`dbgClipMax`,`dbgMinOpacity`,`dbgMaxOpacity`,`dbgMinSize`,`dbgMaxSize`,`dbgOpacityScale`,`dbgSplatOpacityScale`]}}_syncPartOpacityRangeScales(e,t){let n=this._partOpacityRangeScales,r=!1;n.length!==t&&(n.length=t,r=!0);for(let i=0;i<t;i++){let t=!!(this._partOpacityCullings[i]??this._opacityCulling),a=e&&t?e.isCompound?e.getPartOpacityScale(i):e.opacityScale:1;n[i]!==a&&(n[i]=a,r=!0)}return r&&(this._textureDirty=!0,this._resolvedPartData=null),r}_buildTextureData(e){let t=this._maxPartCount,n=new Float32Array(t*5*4);for(let r=0;r<t;r++){let i=r*4,a=(t+r)*4,o=(t*2+r)*4,s=(t*3+r)*4,c=(t*4+r)*4,l=r<e?this._partClippingBoxes[r]??this._clippingBox:this._clippingBox;l?(n[i]=l.min.x,n[i+1]=l.min.y,n[i+2]=l.min.z,n[i+3]=l.max.x,n[a]=l.max.y,n[a+1]=l.max.z):(n[i]=-1e9,n[i+1]=-1e9,n[i+2]=-1e9,n[i+3]=1e9,n[a]=1e9,n[a+1]=1e9);let u=r<e?this._partOpacityCullings[r]??this._opacityCulling:this._opacityCulling,d=r<e?this._partOpacityRangeScales[r]??1:1;u?d>0?(n[a+2]=u.min/d,n[a+3]=u.max/d):u.min<=0&&u.max>=0?(n[a+2]=-1e9,n[a+3]=1e9):(n[a+2]=1e9,n[a+3]=-1e9):(n[a+2]=-1e9,n[a+3]=1e9);let f=r<e?this._partSizeCullings[r]??this._sizeCulling:this._sizeCulling;n[o]=f?f.min:0,n[o+1]=f?f.max:1e9,n[o+2]=r<e?this._partOpacityScales[r]??this._opacityScale:this._opacityScale;let p=r<e?this._partOpacitySaturates[r]??this._opacitySaturate:this._opacitySaturate;n[o+3]=+!!p,n[s]=(r<e?this._partShDcs[r]??this._shDc:this._shDc)?1:0,n[s+1]=(r<e?this._partShOrder1s[r]??this._shOrder1:this._shOrder1)?1:0,n[s+2]=(r<e?this._partShOrder2s[r]??this._shOrder2:this._shOrder2)?1:0,n[s+3]=(r<e?this._partShOrder3s[r]??this._shOrder3:this._shOrder3)?1:0,n[c]=(r<e?this._partShOrder4s[r]??this._shOrder4:this._shOrder4)?1:0}return n}_updateOrCreateTexture(e){this._maxPartCount||=ue(e.getEngine());let t=this._buildTextureData(this._partCount);this._dbgPartDataTexture?this._dbgPartDataTexture.update(t):this._dbgPartDataTexture=F.CreateRGBATexture(t,this._maxPartCount,5,e,!1,!1,1,1),this._textureDirty=!1}bindForSubMesh(e,t,n,r){let i=r.effect;if(!i)return;let a=r.getMesh(),o=a.material?._sourceMesh??a.reservedDataStore?._gaussianSplattingSourceMesh;this._partCount>0&&this._isAnyFeatureActive()?(o&&this._syncPartOpacityRangeScales(o,this._partCount)&&(this._textureDirty=!0),(this._textureDirty||!this._dbgPartDataTexture)&&this._updateOrCreateTexture(t),this._dbgPartDataTexture&&i.setTexture(`dbgPartData`,this._dbgPartDataTexture)):this._partCount===0&&(this._clippingBox&&(i.setVector3(`dbgClipMin`,this._clippingBox.min),i.setVector3(`dbgClipMax`,this._clippingBox.max)),this._opacityCulling&&(i.setFloat(`dbgSplatOpacityScale`,o?.opacityScale??1),i.setFloat(`dbgMinOpacity`,this._opacityCulling.min),i.setFloat(`dbgMaxOpacity`,this._opacityCulling.max)),this._sizeCulling&&(i.setFloat(`dbgMinSize`,this._sizeCulling.min),i.setFloat(`dbgMaxSize`,this._sizeCulling.max)),this._opacityScale!==1&&i.setFloat(`dbgOpacityScale`,this._opacityScale))}dispose(e){this._dbgPartDataTexture?.dispose(),this._dbgPartDataTexture=null}},cc=(()=>{var e;let t=C,n=[],r;return e=class extends t{get isEnabled(){return this._isEnabled}set isEnabled(e){this._isEnabled!==e&&(this._isEnabled=e,this._onIsEnabledChanged())}_onIsEnabledChanged(){}constructor(e,t,r){super(e,`GaussianSplatSolidColor`,200),this._partColors=ne(this,n),this._isEnabled=!0,this._partColorArray=[],this._partColors=t,this._maxPartCount=r??ue(e.getScene().getEngine()),this._enable(!0)}updatePartColors(e){this._partColors=e}getClassName(){return`GaussianSplattingSolidColorMaterialPlugin`}isCompatible(e){switch(e){case 0:case 1:return!0;default:return!1}}isReadyForSubMesh(e,t,n,r){return!0}getCustomCode(e,t=0){let n=this._maxPartCount;return t===1?this._getCustomCodeWGSL(e,n):this._getCustomCodeGLSL(e,n)}_getCustomCodeGLSL(e,t){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:L(0),CUSTOM_VERTEX_UPDATE:`
#if IS_COMPOUND
    vPartIndex = float(splat.partIndex);
#else
    vPartIndex = 0.0;
#endif
                `}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
${L(0)}
uniform float solidColorEnabled;
uniform vec3 partColors[${t}];
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
if (solidColorEnabled > 0.5) {
    int partIdx = int(vPartIndex + 0.5);
    finalColor = vec4(partColors[partIdx], finalColor.w);
}
                `}:null}_getCustomCodeWGSL(e,t){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:L(1),CUSTOM_VERTEX_UPDATE:`
#if IS_COMPOUND
    vertexOutputs.vPartIndex = f32(splat.partIndex);
#else
    vertexOutputs.vPartIndex = 0.0;
#endif
                `}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
${L(1)}
uniform solidColorEnabled: f32;
uniform partColors: array<vec3f, ${t}>;
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
if (uniforms.solidColorEnabled > 0.5) {
    var partIdx: i32 = i32(fragmentInputs.vPartIndex + 0.5);
    finalColor = vec4f(uniforms.partColors[partIdx], finalColor.w);
}
                `}:null}getUniforms(){return{externalUniforms:[`partColors`,`solidColorEnabled`]}}bindForSubMesh(e,t,n,r){let i=r.effect;if(!i)return;i.setFloat(`solidColorEnabled`,+!!this._isEnabled);let a=this._partColorArray;a.length=0;for(let e=0;e<this._maxPartCount;e++){let t=this._partColors[e];t?a.push(t.r,t.g,t.b):a.push(0,0,0)}i.setArray3(`partColors`,a)}},(()=>{let i=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;r=[p()],x(e,null,r,{kind:`getter`,name:`isEnabled`,static:!1,private:!1,access:{has:e=>`isEnabled`in e,get:e=>e.isEnabled},metadata:i},null,n),i&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i})})(),e})(),lc=(()=>{var e;let t=C,n=[],r,i;return e=class extends t{get isEnabled(){return this._isEnabled}set isEnabled(e){this._isEnabled=e}get sizeScale(){return this._sizeScale}set sizeScale(e){if(!Number.isFinite(e)||e<=0)throw RangeError(`sizeScale must be a positive finite number of pixels.`);this._sizeScale=e}constructor(e){super(e,`GaussianSplattingSize`,210),this._isEnabled=(ne(this,n),!0),this._sizeScale=16,this._enable(!0)}getClassName(){return`GaussianSplattingSizeMaterialPlugin`}isCompatible(e){return e===0||e===1}getCustomCode(e,t=0){let n=t===1;return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:n?`varying vSplatSizeBrightness: f32;
uniform splatSizeScale: f32;`:`varying float vSplatSizeBrightness;
uniform float splatSizeScale;`,CUSTOM_VERTEX_UPDATE:n?`vertexOutputs.vSplatSizeBrightness = 0.0;`:`vSplatSizeBrightness = 0.0;`,CUSTOM_GAUSSIAN_SPLAT_PROJECTED_SIZE:n?`vertexOutputs.vSplatSizeBrightness = uniforms.splatSizeScale / (uniforms.splatSizeScale + 2.0 * max(length(majorAxis * scale), length(minorAxis * scale)));`:`vSplatSizeBrightness = splatSizeScale / (splatSizeScale + 2.0 * max(length(majorAxis * scale), length(minorAxis * scale)));`}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:n?`varying vSplatSizeBrightness: f32;
uniform splatSizeEnabled: f32;`:`varying float vSplatSizeBrightness;
uniform float splatSizeEnabled;`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:n?`if (uniforms.splatSizeEnabled > 0.5) { finalColor = vec4f(vec3f(fragmentInputs.vSplatSizeBrightness), finalColor.a); }`:`if (splatSizeEnabled > 0.5) { finalColor = vec4(vec3(vSplatSizeBrightness), finalColor.a); }`}:null}getUniforms(){return{externalUniforms:[`splatSizeScale`,`splatSizeEnabled`]}}bindForSubMesh(e,t,n,r){r.effect?.setFloat(`splatSizeScale`,this._sizeScale),r.effect?.setFloat(`splatSizeEnabled`,+!!this._isEnabled)}},(()=>{let a=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;r=[p()],i=[p()],x(e,null,r,{kind:`getter`,name:`isEnabled`,static:!1,private:!1,access:{has:e=>`isEnabled`in e,get:e=>e.isEnabled},metadata:a},null,n),x(e,null,i,{kind:`getter`,name:`sizeScale`,static:!1,private:!1,access:{has:e=>`sizeScale`in e,get:e=>e.sizeScale},metadata:a},null,n),a&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:a})})(),e})(),uc=(()=>{var e;let t=C,n=[],r,i;return e=class extends t{get isEnabled(){return this._isEnabled}set isEnabled(e){e!==this._isEnabled&&(this._isEnabled=e,e&&(this._originalAlphaMode=this._material.alphaMode,this._originalDisableDepthWrite=this._material.disableDepthWrite,this._originalForceDepthWrite=this._material.forceDepthWrite),this._applyBlendState())}get intensity(){return this._intensity}set intensity(e){if(!Number.isFinite(e)||e<=0)throw RangeError(`intensity must be a positive finite number.`);this._intensity=e}constructor(e){super(e,`GaussianSplattingOverdraw`,220),this._isEnabled=(ne(this,n),!0),this._intensity=1/256,this._originalAlphaMode=e.alphaMode,this._originalDisableDepthWrite=e.disableDepthWrite,this._originalForceDepthWrite=e.forceDepthWrite,this._applyBlendState(),this._enable(!0)}_applyBlendState(){this._isEnabled?(this._material.alphaMode=6,this._material.disableDepthWrite=!0,this._material.forceDepthWrite=!1):(this._material.alphaMode===6&&(this._material.alphaMode=this._originalAlphaMode),this._material.disableDepthWrite&&(this._material.disableDepthWrite=this._originalDisableDepthWrite),this._material.forceDepthWrite||(this._material.forceDepthWrite=this._originalForceDepthWrite))}getClassName(){return`GaussianSplattingOverdrawMaterialPlugin`}isCompatible(e){return e===0||e===1}getCustomCode(e,t=0){if(e!==`fragment`)return null;let n=t===1;return{CUSTOM_FRAGMENT_DEFINITIONS:n?`uniform splatOverdrawEnabled: f32;
uniform splatOverdrawIntensity: f32;`:`uniform float splatOverdrawEnabled;
uniform float splatOverdrawIntensity;`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:n?`if (uniforms.splatOverdrawEnabled > 0.5) { if (finalColor.a <= 0.0) { discard; } finalColor = vec4f(vec3f(uniforms.splatOverdrawIntensity), 1.0); }`:`if (splatOverdrawEnabled > 0.5) { if (finalColor.a <= 0.0) discard; finalColor = vec4(vec3(splatOverdrawIntensity), 1.0); }`}}getUniforms(){return{externalUniforms:[`splatOverdrawEnabled`,`splatOverdrawIntensity`]}}bindForSubMesh(e,t,n,r){r.effect?.setFloat(`splatOverdrawEnabled`,+!!this._isEnabled),r.effect?.setFloat(`splatOverdrawIntensity`,this._intensity)}dispose(){this.isEnabled=!1}serialize(){return{...super.serialize(),originalAlphaMode:this._originalAlphaMode,originalDisableDepthWrite:this._originalDisableDepthWrite,originalForceDepthWrite:this._originalForceDepthWrite}}parse(e,t,n){super.parse(e,t,n),this._isEnabled&&(this._originalAlphaMode=e.originalAlphaMode??this._originalAlphaMode,this._originalDisableDepthWrite=e.originalDisableDepthWrite??this._originalDisableDepthWrite,this._originalForceDepthWrite=e.originalForceDepthWrite??this._originalForceDepthWrite,this._applyBlendState())}copyTo(e){super.copyTo(e),e._isEnabled&&(e._originalAlphaMode=this._originalAlphaMode,e._originalDisableDepthWrite=this._originalDisableDepthWrite,e._originalForceDepthWrite=this._originalForceDepthWrite,e._applyBlendState())}},(()=>{let a=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;r=[p()],i=[p()],x(e,null,r,{kind:`getter`,name:`isEnabled`,static:!1,private:!1,access:{has:e=>`isEnabled`in e,get:e=>e.isEnabled},metadata:a},null,n),x(e,null,i,{kind:`getter`,name:`intensity`,static:!1,private:!1,access:{has:e=>`intensity`in e,get:e=>e.intensity},metadata:a},null,n),a&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:a})})(),e})(),H=32,dc=!1,el=null,tl=!1;async function nl(){try{await Promise.all([s(()=>Promise.resolve().then(()=>di),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>ao),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>uo),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>eo),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>oi),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>is),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>ia),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>ei),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>sn),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>nn),void 0,import.meta.url),s(()=>Promise.resolve().then(()=>dn),void 0,import.meta.url)]),dc=!0}catch(e){tl=!0,el=null,i.Error(`GaussianSplattingMesh: failed to load point-splatting shaders: ${String(e)}`)}}var rl=new Float32Array(1),il=new Uint32Array(rl.buffer);function al(e,t){return(ee(e)|ee(t)<<16)>>>0}var ol=class{constructor(e){this._colorMode=!1,this._depthMode=!1,this._projectionClipRange=new Float64Array(2),this._scale=1,this._renderScale=`auto`,this._occlusionCulling=!1,this._autoN=2,this._autoMeasuredGeneration=-1,this._lastRenderedGeneration=-1,this._autoRequestId=0,this._budgetReadPending=!1,this._resultReady=!1,this._colorHistoryReady=!1,this._colorUsesCameraTransform=!1,this._cameraFrameId=-1,this._cameraId=-1,this._progressReady=!1,this._computedWidth=0,this._computedHeight=0,this._progressFrameCount=0,this._progressGeneration=-1,this._progressCycleLength=0,this._streamingWarned=!1,this._sourceWarned=!1,this._opacityWarned=!1,this._workloadWarned=!1,this._invalidProjectionWarned=!1,this._renderer=null,this._blit=null,this._blitMesh=null,this._depthBlit=null,this._depthBlitMesh=null,this._computeObserver=null,this._cameraObserver=null,this._restoreObserver=null,this._splatCount=0,this._partCount=1,this._decodedPartCount=0,this._decodedRevision=-1,this._decodedShDegree=-1,this._partLocalMin=new Float32Array(3),this._partLocalMax=new Float32Array(3),this._partScratch=new Float32Array(40),this._decodedSplatsData=null,this._vpMatrix=new o,this._cameraVpMatrix=new o,this._inverseProjection=new o,this._outputSize={width:1,height:1},this._depthSpan=[0,0],this._mesh=e,this._scene=e.getScene()}get colorRenderMode(){return this._colorMode}set colorRenderMode(e){e!==this._colorMode&&(e&&!this._scene.getEngine().isWebGPU?i.Warn(`GaussianSplattingMesh: point-splatting render mode requires a WebGPU engine; ignoring.`):(this._colorMode=e,e||(this._colorHistoryReady=!1),e?(this._ensureCompute(),this._enableColorBlit()):(this._blitMesh?.setEnabled(!1),this._releaseComputeIfIdle())))}get depthRenderMode(){return this._depthMode}set depthRenderMode(e){e!==this._depthMode&&(e&&!this._scene.getEngine().isWebGPU?i.Warn(`GaussianSplattingMesh: point-splatting depth render mode requires a WebGPU engine; ignoring.`):(this._depthMode=e,e?(this._ensureCompute(),this._enableDepthBlit()):(this._depthBlitMesh?.setEnabled(!1),this._releaseComputeIfIdle())))}get progress(){return!this._computeActive||!this._progressReady||!this._renderer?null:{renderedFrameCount:this._progressFrameCount,accumulationVersion:this._progressGeneration,pixelCycleLength:this._progressCycleLength}}get _computeActive(){return(this._colorMode||this._depthMode)&&!tl&&!this._mesh._pointStreamingUnsupported&&!this._hasUnsupportedSource&&!this._mesh._pointOpacityUnsupported}get _hasUnsupportedSource(){return this._mesh.useSog||!this._mesh._splatsData&&this._mesh.getTotalVertices()>0}get pointScale(){return this._scale}set pointScale(e){e!==this._scale&&(this._scale=e,this._renderer&&(this._renderer.pointScale=e,this._renderer.resetAccumulation()))}get occlusionCulling(){return this._occlusionCulling}set occlusionCulling(e){e!==this._occlusionCulling&&(this._occlusionCulling=e,this._renderer&&(this._renderer.occlusionCulling=e,this._renderer.resetAccumulation()))}_ensureCompute(){let e=this._scene.getEngine();!dc&&!el&&(tl=!1,el=nl()),this._renderer||(ae(),this._renderer=new rc(e),this._renderer.pointScale=this._scale,this._renderer.occlusionCulling=this._occlusionCulling,this._decodedSplatsData=null),!this._mesh._pointStreamingUnsupported&&!this._hasUnsupportedSource&&this._isWorkloadSupported()&&this._syncData(),this._computeObserver||=this._scene.onBeforeRenderObservable.add(()=>{this._resultReady=!1}),this._cameraObserver||=this._scene.onBeforeCameraRenderObservable.add(e=>{this._cameraFrameId=this._scene.getFrameId(),this._cameraId=e.uniqueId,this._cameraVpMatrix.copyFrom(this._scene.getTransformMatrix())}),this._restoreObserver||=e.onContextRestoredObservable.add(()=>{this._releaseComputeResources(),this._releaseBlitResources(),this._ensureCompute(),this._colorMode&&this._enableColorBlit(),this._depthMode&&this._enableDepthBlit()})}_releaseComputeIfIdle(){this._colorMode||this._depthMode||(this._computeObserver&&=(this._scene.onBeforeRenderObservable.remove(this._computeObserver),null),this._cameraObserver&&=(this._scene.onBeforeCameraRenderObservable.remove(this._cameraObserver),null),this._restoreObserver&&=(this._scene.getEngine().onContextRestoredObservable.remove(this._restoreObserver),null),this._releaseComputeResources())}_releaseComputeResources(){this._autoRequestId++,this._renderer?.dispose(),this._renderer=null,this._decodedSplatsData=null,this._resultReady=!1,this._colorHistoryReady=!1,this._cameraFrameId=-1,this._progressReady=!1,this._budgetReadPending=!1,this._autoN=2,this._autoMeasuredGeneration=-1,this._lastRenderedGeneration=-1}_releaseBlitResources(){this._blit?.dispose(),this._blitMesh?.dispose(),this._depthBlit?.dispose(),this._depthBlitMesh?.dispose(),this._blit=null,this._blitMesh=null,this._depthBlit=null,this._depthBlitMesh=null}_createBlitMesh(e,t){let n=new k(e,this._scene),r=new N;return r.positions=[-1,-1,0,3,-1,0,-1,3,0],r.indices=[0,1,2],r.applyToMesh(n),n.material=t,n.doNotSerialize=!0,n.isPickable=!1,n.doNotSyncBoundingInfo=!0,n.setEnabled(!1),n.reservedDataStore={hidden:!0},n.computeWorldMatrix(!0),n._internalAbstractMeshDataInfo._pipelineWaitOwner=this._mesh._internalAbstractMeshDataInfo,n}_enableColorBlit(){this._blit||(this._blit=new ic(this._mesh.name+`_blit`,this._scene),this._blit.doNotSerialize=!0),this._blitMesh||=this._createBlitMesh(this._mesh.name+`_blitMesh`,this._blit)}_enableDepthBlit(){this._depthBlit||(this._depthBlit=new ac(this._mesh.name+`_depthBlit`,this._scene),this._depthBlit.doNotSerialize=!0),this._depthBlitMesh||=this._createBlitMesh(this._mesh.name+`_depthBlitMesh`,this._depthBlit)}_isWorkloadSupported(){let e=this._mesh._splatsData,t=e?e.byteLength/H|0:0,n=this._mesh._shData?.length?this._mesh._shDegree:0,{width:r,height:a}=this._getOutputSize();return this._renderer.supportsWorkload(t,n,r,a)?!0:(this._workloadWarned||(this._workloadWarned=!0,i.Warn(`GaussianSplattingMesh: point splatting needs storage buffers larger than this device allows (${t} splats at ${r}x${a}); falling back to the classic renderer.`)),!1)}_syncData(){if(this._mesh._splatDataPending)return;let e=this._mesh._splatsData,t=e?e.byteLength/H|0:0,n=this._mesh.isCompound?this._mesh.partCount:1,r=this._mesh._splatDataRevision,i=this._mesh._shDegree;(e!==this._decodedSplatsData||t!==this._splatCount||n!==this._decodedPartCount||r!==this._decodedRevision||i!==this._decodedShDegree)&&(this._decodedSplatsData=e,this._decodedPartCount=n,this._decodedRevision=r,this._decodedShDegree=i,!e||t===0?this._splatCount=0:this._decode(e))}_decode(e){let t=new Uint8Array(e),n=new Float32Array(e),r=t.length/H|0,i=this._mesh._getPointDecodeInputs(),a=i.positions,s=i.flipY?-1:1,c=this._mesh.isCompound?i.partIndices:null,l=this._mesh.isCompound?this._mesh.partCount:1;if(c)for(let e=0;e<r;e++)c[e]+1>l&&(l=c[e]+1);let u=new Float32Array(r*4),d=new Uint32Array(r*4),f=new Uint32Array(r),p=this._packSh(this._mesh._shData??void 0,this._mesh._shDegree,r),m=new g,h=new o,_=new o,v=new o,y=new Float32Array(l*3).fill(1/0),b=new Float32Array(l*3).fill(-1/0),x=i.activeRanges,S=x?new Uint8Array(r):null;if(x&&S)for(let e=0;e<x.length;e+=2)S.fill(1,x[e],Math.min(r,x[e]+x[e+1]));for(let e=0;e<r;e++){let r=!S||S[e]!==0,i=a?a[4*e]:n[8*e],l=a?a[4*e+1]:n[8*e+1]*s,p=a?a[4*e+2]:n[8*e+2],g=H*e+28;m.set((t[g+1]-127.5)/127.5,(t[g+2]-127.5)/127.5,(t[g+3]-127.5)/127.5,-(t[g+0]-127.5)/127.5),m.normalize(),m.toRotationMatrix(h),o.ScalingToRef(n[8*e+3]*2,n[8*e+4]*2,n[8*e+5]*2,_),h.multiplyToRef(_,v);let x=v.m,C=c?c[e]:0;u[4*e+0]=i,u[4*e+1]=l,u[4*e+2]=p,u[4*e+3]=C;let U=C*3;r&&i<y[U]&&(y[U]=i),r&&l<y[U+1]&&(y[U+1]=l),r&&p<y[U+2]&&(y[U+2]=p),r&&i>b[U]&&(b[U]=i),r&&l>b[U+1]&&(b[U+1]=l),r&&p>b[U+2]&&(b[U+2]=p);let T=x[0]*x[0]+x[1]*x[1]+x[2]*x[2],E=x[0]*x[4]+x[1]*x[5]+x[2]*x[6],D=x[0]*x[8]+x[1]*x[9]+x[2]*x[10],O=x[4]*x[4]+x[5]*x[5]+x[6]*x[6],k=x[4]*x[8]+x[5]*x[9]+x[6]*x[10],A=x[8]*x[8]+x[9]*x[9]+x[10]*x[10],j=Math.max(Math.abs(T),Math.abs(E),Math.abs(D),Math.abs(O),Math.abs(k),Math.abs(A));j>0||(j=1);let M=1/j;d[4*e+0]=al(T*M,E*M),d[4*e+1]=al(D*M,O*M),d[4*e+2]=al(k*M,A*M),rl[0]=j,d[4*e+3]=il[0];let N=H*e+24;f[e]=t[N]|t[N+1]<<8|t[N+2]<<16|(r?t[N+3]:0)<<24}this._splatCount=r,this._partCount=l,this._partLocalMin=y,this._partLocalMax=b,this._partScratch.length!==l*40&&(this._partScratch=new Float32Array(l*40)),this._renderer.updateSplats(u,d,f,p,this._mesh._shDegree,r)}_packSh(e,t,n){if(!e||e.length===0||t<1)return null;let r=nc(t),i=(t===1?3:t===2?8:t===3?15:24)*3,a=new Uint8Array(n*r);for(let t=0;t<n;t++){let n=t*r;for(let r=0;r<i;r++){let i=e[r/16|0];a[n+r]=i[t*16+r%16]}}return new Uint32Array(a.buffer)}_uploadParts(){this._renderer.debugActive=+!!this._packParts(),this._renderer.setPartData(this._partScratch,this._partCount)}_packParts(){let e=this._partCount;this._partScratch.length!==e*40&&(this._partScratch=new Float32Array(e*40));let t=this._partScratch,n=this._mesh.isCompound,r=this._mesh.computeWorldMatrix(!0);n&&this._mesh._syncPartProxyWorldMatrices();let i=(this._mesh.material?.alpha??1)*this._mesh.opacityScale,a=this._mesh.material?.pluginManager?.getPlugin(`GaussianSplattingDebug`),o=a?.constructor,s=a instanceof V&&o===V&&a.isDebugActive,c=null,l=0;if(a&&s){let t=a.getResolvedPartData(e,this._scene.getEngine(),this._mesh);c=t.data,l=t.maxPartCount}for(let a=0;a<e;a++){let e=(n?this._mesh.getWorldMatrixForPart(a):r).m,o=n?this._mesh.getPartVisibility(a):this._mesh.visibility,s=a*40;if(t.set(e,s),t[s+16]=o*i*(n?this._mesh.getPartOpacityScale(a):1),t[s+17]=0,t[s+18]=0,t[s+19]=0,c)for(let e=0;e<5;e++){let n=(l*e+a)*4,r=s+20+e*4;t[r]=c[n],t[r+1]=c[n+1],t[r+2]=c[n+2],t[r+3]=c[n+3]}else t[s+20]=-1e9,t[s+21]=-1e9,t[s+22]=-1e9,t[s+23]=1e9,t[s+24]=1e9,t[s+25]=1e9,t[s+26]=0,t[s+27]=1,t[s+28]=0,t[s+29]=1e9,t[s+30]=1,t[s+31]=0,t[s+32]=1,t[s+33]=1,t[s+34]=1,t[s+35]=1,t[s+36]=1,t[s+37]=0,t[s+38]=0,t[s+39]=0}return s}_depthInputsMatchColorHistory(){let e=this._renderer;if(!this._colorHistoryReady||!e)return!0;let t=this._mesh.material,n=this._colorUsesCameraTransform?this._getCameraTransform():this._vpMatrix;if(this._decodedSplatsData!==this._mesh._splatsData||this._decodedRevision!==this._mesh._splatDataRevision||this._decodedShDegree!==this._mesh._shDegree||!n?.equalsWithEpsilon(this._scene.getTransformMatrix(),1e-5)||e.kernelSize!==(t.kernelSize||I.KernelSize)||e.minPixelSize!==t.minPixelSize||e.compensation!==t.compensation)return!1;let r=+!!this._packParts();return e.debugActive===r&&e._matchesPartData(this._partScratch,this._partCount)}_getCameraTransform(){return this._cameraFrameId===this._scene.getFrameId()?this._cameraId===this._scene.activeCamera?.uniqueId?this._cameraVpMatrix:null:this._scene.activeCamera?.getTransformationMatrix()??null}_getProjectionClipRange(e){let t=this._scene.getEngine(),n=e.m,r=t.useReverseDepthBuffer?1:t.isNDCHalfZRange?0:-1,i=t.useReverseDepthBuffer?t.isNDCHalfZRange?0:-1:1,a=this._scene.useRightHandedSystem?-1:1,o=a*(n[14]-r*n[15])/(r*n[11]-n[10]),s=i*n[11]-n[10],c=s===0?1/0:a*(n[14]-i*n[15])/s;return!Number.isFinite(o)||!(c>o)||!(c>0)?null:(this._projectionClipRange[0]=o,this._projectionClipRange[1]=c===1/0?0:c,this._projectionClipRange)}_viewZSpan(e,t,n,r=!0){let i=1/0,a=-1/0,o=this._partScratch;for(let t=0;t<this._partCount;t++){let n=t*40,r=t*3,s=this._partLocalMin[r];if(!isFinite(s))continue;let c=this._partLocalMin[r+1],l=this._partLocalMin[r+2],u=this._partLocalMax[r],d=this._partLocalMax[r+1],f=this._partLocalMax[r+2];for(let t=0;t<8;t++){let r=t&1?u:s,p=t&2?d:c,m=t&4?f:l,h=o[n+0]*r+o[n+4]*p+o[n+8]*m+o[n+12],g=o[n+1]*r+o[n+5]*p+o[n+9]*m+o[n+13],_=o[n+2]*r+o[n+6]*p+o[n+10]*m+o[n+14],v=e[2]*h+e[6]*g+e[10]*_+e[14],y=this._scene.useRightHandedSystem?-v:v;y<i&&(i=y),y>a&&(a=y)}}let s=r?t:-1/0,c=r&&n>0?n:1/0;if(i=Math.max(s,i),a=Math.min(c,a),!isFinite(i)||a<i)this._depthSpan[0]=t,this._depthSpan[1]=n>t?n:t+1;else if(a===i){let e=Math.max(Math.abs(i)*.001,1e-4);this._depthSpan[0]=Math.max(s,i-e),this._depthSpan[1]=a+e}else this._depthSpan[0]=i,this._depthSpan[1]=a;return this._depthSpan}_coprimeStride(e){if(e<=2)return 1;let t=Math.max(1,Math.round(e*.6180339887)),n=t,r=e;for(;r!==0;){let e=n%r;n=r,r=e}for(;n!==1;)for(t++,n=t,r=e;r!==0;){let e=n%r;n=r,r=e}return t}_budget(){return this._scene.getEngine().hostInformation?.isMobile?typeof navigator<`u`&&navigator.userAgent&&/iPad|iPhone|iPod/.test(navigator.userAgent)?9e6:6e6:15e6}_updateAutoScale(e,t,n){!this._budgetReadPending&&this._renderer&&(this._budgetReadPending=!0,this._convergeAutoScaleAsync(e,t,n,this._autoRequestId))}async _convergeAutoScaleAsync(e,t,n,r){let a=this._renderer;if(a)try{let i=await a.readPointCountAsync();if(a!==this._renderer||!this._computeActive||r!==this._autoRequestId||this._renderScale!==`auto`)return;if(i>0){let r=i*e*e,o=Math.max(1,Math.min(8,Math.ceil(Math.sqrt(r/this._budget())))),s=!n||a.accumulationVersion!==t,c=o!==this._autoN;if(this._autoN=o,c&&a.resetAccumulation(),s)return;this._autoMeasuredGeneration=a.accumulationVersion}}catch(e){a===this._renderer&&this._computeActive&&i.Error(`GaussianSplattingMesh: point-splatting budget readback failed: ${String(e)}`)}finally{a===this._renderer&&(this._budgetReadPending=!1)}}_getOutputSize(e=!1){let t=this._scene.getEngine(),n=this._scene.activeCamera,r=this._scene.postProcessesEnabled?n?._getFirstPostProcess():null,i=n?.outputRenderTarget,a,o,s=this._depthMode&&!e?this._getCurrentDepthRenderer()?.getDepthMap():null;return s?(a=s.getRenderWidth(),o=s.getRenderHeight()):r&&r.width>0&&r.height>0?(a=r.width,o=r.height):i?(a=i.getRenderWidth(),o=i.getRenderHeight()):(a=t.getRenderWidth(!0),o=t.getRenderHeight(!0)),this._outputSize.width=Math.max(1,a),this._outputSize.height=Math.max(1,o),this._outputSize}_syncRenderInputs(){if(this._syncData(),this._splatCount===0)return;let e=this._mesh.material,t=e?.kernelSize||I.KernelSize,n=e?e.minPixelSize:I.MinPixelSize,r=e?.compensation??I.Compensation,i=this._renderer;(i.kernelSize!==t||i.minPixelSize!==n||i.compensation!==r)&&(i.kernelSize=t,i.minPixelSize=n,i.compensation=r,i.resetAccumulation()),this._uploadParts()}_runCompute(){if(this._resultReady=!1,this._progressReady=!1,(this._colorMode||this._depthMode)&&this._mesh._pointStreamingUnsupported&&!this._streamingWarned&&(this._streamingWarned=!0,i.Warn(`GaussianSplattingMesh: point splatting does not support streamed parts (their splats are GPU-decoded and never reach the retained CPU splat data); falling back to the classic renderer.`)),(this._colorMode||this._depthMode)&&this._mesh._pointOpacityUnsupported&&!this._opacityWarned&&(this._opacityWarned=!0,i.Warn(`GaussianSplattingMesh: point splatting does not support opacity above 1 (SOG v3); falling back to the classic renderer.`)),(this._colorMode||this._depthMode)&&this._hasUnsupportedSource&&!this._sourceWarned&&(this._sourceWarned=!0,i.Warn(`GaussianSplattingMesh: point splatting requires retained CPU splat data; GPU-only SOG textures and streams use the classic renderer.`)),!this._computeActive||!this._mesh.isEnabled()||!this._renderer||!dc||this._hasUnsupportedView()||!this._isWorkloadSupported()||(this._syncRenderInputs(),this._splatCount===0))return;let e=this._scene.activeCamera,t=this._scene.getEngine(),{width:n,height:r}=this._getOutputSize(),a=this._renderScale,o=a===`auto`?this._autoN:Math.max(1,Math.min(8,Math.round(1/Math.max(a,.001)))),s=Math.max(1,Math.ceil(n/o)),c=Math.max(1,Math.ceil(r/o)),l=o*o,u=this._renderer.renderedFrameCount%l*this._coprimeStride(l)%l,d=u%o,f=Math.floor(u/o),p=this._scene.getViewMatrix(),m=this._scene.getProjectionMatrix(),h=m.determinant();if(!Number.isFinite(h)||h===0){this._invalidProjectionWarned||(this._invalidProjectionWarned=!0,i.Error(`GaussianSplattingMesh: the camera projection matrix is not finite and invertible; point splatting skips the mesh.`));return}this._invalidProjectionWarned=!1,m.invertToRef(this._inverseProjection),this._vpMatrix.copyFrom(this._scene.getTransformMatrix());let g=n*m.m[0]/(2*o),_=r*m.m[5]/(2*o),v=e.globalPosition;this._renderer.rightHandedSystem=this._scene.useRightHandedSystem,this._renderer.isOrthographic=Math.abs(m.m[15]-1)<.001;let y=this._mesh.material,b=tc(m),x=b?null:this._getProjectionClipRange(m),S=x?.[0]??e.minZ,C=x?.[1]??(e.ignoreCameraMaxZ?0:e.maxZ),[U,T]=this._viewZSpan(p.m,S,C,!b);if(this._renderer.setCamera(p,this._vpMatrix,S,C,g,_,v.x,v.y,v.z,U,T),this._renderer.setProjectionMatrix(m,this._inverseProjection,t.useReverseDepthBuffer),!this._renderer.renderToBuffer(s,c,n,r,o,d,f))return;this._resultReady=!0,this._progressReady=!0,this._computedWidth=n,this._computedHeight=r,this._progressFrameCount=this._renderer.renderedFrameCount,this._progressGeneration=this._renderer.accumulationVersion,this._progressCycleLength=this._renderer.pixelCycleLength;let E=this._renderer.accumulationVersion,D=E!==this._lastRenderedGeneration;this._lastRenderedGeneration=E,a===`auto`&&this._autoMeasuredGeneration!==E&&this._updateAutoScale(o,E,!D);let O=this._renderer.accumBuffer,k=this._renderer.accumDepthBuffer;if(O&&k&&(this._colorMode&&this._blit&&(this._blit.setAccumBuffer(O),this._blit.setAccumDepthBuffer(k),this._blit.setResolution(this._renderer.outputWidth,this._renderer.outputHeight),this._blit.setInverseProjection(this._inverseProjection),this._blit.setLogarithmicDepthConstant(y?.useLogarithmicDepth?2/(Math.log(e.maxZ+1)/Math.LN2):0)),this._depthMode&&this._depthBlit)){this._depthBlit.setAccumBuffer(O),this._depthBlit.setAccumDepthBuffer(k),this._depthBlit.setResolution(this._renderer.outputWidth,this._renderer.outputHeight),this._depthBlit.setInverseProjection(this._inverseProjection);let n,r;e.mode===1?(n=!t.useReverseDepthBuffer&&t.isNDCHalfZRange?0:1,r=t.useReverseDepthBuffer&&t.isNDCHalfZRange?0:1):(n=t.useReverseDepthBuffer&&t.isNDCHalfZRange?e.minZ:t.isNDCHalfZRange?0:e.minZ,r=t.useReverseDepthBuffer&&t.isNDCHalfZRange?0:e.maxZ),this._depthBlit.setDepthValues(n,n+r),this._depthBlit.setReverseDepth(t.useReverseDepthBuffer)}}_hasUnsupportedView(){let e=this._scene,t=e.activeCamera;if(!t||e.floatingOriginMode)return!0;let n=t.getProjectionMatrix();if(!tc(n)&&!this._getProjectionClipRange(n))return!0;let r=this._mesh.material;return(e.activeCameras?.length??0)>1||t._rigCameras.length>0||!!(r?.clipPlane||r?.clipPlane2||r?.clipPlane3||r?.clipPlane4||r?.clipPlane5||r?.clipPlane6)||!!(e.clipPlane||e.clipPlane2||e.clipPlane3||e.clipPlane4||e.clipPlane5||e.clipPlane6)}_isMainColorPass(){let e=this._scene.getEngine(),t=this._scene.activeCamera,n=t?.outputRenderTarget?.renderPassId??t?.renderPassId??0;return e.currentRenderPassId===n&&!this._mesh.getMaterialForRenderPass(e.currentRenderPassId)}_getCurrentDepthRenderer(){let e=this._scene._depthRenderer,t=this._scene.activeCamera;if(!e||!t)return null;let n=e[t.uniqueId];return!n||!n.enabled||n.getDepthMap().renderPassIds.indexOf(this._scene.getEngine().currentRenderPassId)===-1?null:n}_isDepthPass(){return!!this._getCurrentDepthRenderer()}dispose(){this._computeObserver&&=(this._scene.onBeforeRenderObservable.remove(this._computeObserver),null),this._cameraObserver&&=(this._scene.onBeforeCameraRenderObservable.remove(this._cameraObserver),null),this._restoreObserver&&=(this._scene.getEngine().onContextRestoredObservable.remove(this._restoreObserver),null),this._releaseComputeResources(),this._releaseBlitResources(),this._colorMode=!1,this._depthMode=!1}get renderScale(){return this._renderScale}set renderScale(e){e!==this._renderScale&&(this._renderScale=e,this._autoRequestId++,this._autoMeasuredGeneration=-1,this._renderer?.resetAccumulation())}invalidateDecodedSplats(){this._decodedSplatsData=null,this._renderer?.resetAccumulation()}_supportsSourceMaterialPlugins(){let e=this._mesh.material?.pluginManager?._plugins;if(!e)return!0;for(let t of e){let e=t.constructor;if(!(e===V&&t instanceof V||e===cc&&t instanceof cc&&!t.isEnabled||e===lc&&t instanceof lc&&!t.isEnabled||e===uc&&t instanceof uc&&!t.isEnabled))return!1}return!0}get handlesCurrentPass(){let e=this._mesh.getMaterialForRenderPass(this._scene.getEngine().currentRenderPassId),t=this._depthMode?this._getCurrentDepthRenderer():null,n=this._scene.activeCamera?.viewport,r=!!n&&n.x===0&&n.y===0&&n.width===1&&n.height===1,i=!!t&&(r||t.getDepthMap().ignoreCameraViewport)&&!this._scene.forceWireframe&&!this._scene.forcePointsCloud;if(e&&!t?._isGaussianSplattingDepthMaterial(e))return!1;let a=this._scene.fogEnabled&&this._scene.fogMode!==on.FOGMODE_NONE&&this._mesh.applyFog&&!!this._mesh.material?.fogEnabled,o=this._colorMode&&r&&this._mesh.material?.alphaMode===2&&this._mesh.material.needAlphaBlendingForMesh(this._mesh)&&!this._mesh.material.needAlphaTestingForMesh(this._mesh)&&this._mesh._getRenderingFillMode(this._mesh.material.fillMode)===A.TriangleFillMode&&this._mesh.material.constructor===I&&this._supportsSourceMaterialPlugins()&&!a;if(i&&t&&o){let e=t.getDepthMap(),n=this._getOutputSize(!0);i=e.getRenderWidth()===n.width&&e.getRenderHeight()===n.height&&this._depthInputsMatchColorHistory()}return(o&&this._isMainColorPass()||i)&&this._computeActive&&!this._hasUnsupportedView()&&(!this._renderer||this._isWorkloadSupported())}drawColorPass(e){if(!this.handlesCurrentPass)return this._computeActive||this._runCompute(),!1;let t=this._colorMode&&this._isMainColorPass(),n=this._depthMode&&this._isDepthPass(),{width:r,height:i}=this._getOutputSize();if(this._resultReady&&this._renderer&&(this._syncRenderInputs(),this._renderer.accumulationVersion!==this._progressGeneration&&(this._resultReady=!1)),this._resultReady&&this._vpMatrix.equalsWithEpsilon(this._scene.getTransformMatrix(),1e-5)&&this._computedWidth===r&&this._computedHeight===i||this._runCompute(),!this._resultReady)return!0;if(t&&(this._colorHistoryReady=!0,this._colorUsesCameraTransform=this._getCameraTransform()?.equalsWithEpsilon(this._vpMatrix,1e-5)??!1),t&&this._blitMesh&&this._blitMesh.subMeshes.length>0&&this._blit?.isReady(this._blitMesh,!1,this._blitMesh.subMeshes[0])){let t=this._blitMesh,n=this._mesh.material;if(n){this._blit.disableColorWrite=n.disableColorWrite,this._blit.disableDepthWrite=n.disableDepthWrite,this._blit.forceDepthWrite=n.forceDepthWrite,this._blit.depthFunction=n.depthFunction,this._blit.zOffset=n.zOffset,this._blit.zOffsetUnits=n.zOffsetUnits;let e=n.stencil,t=this._blit.stencil;t.enabled=e.enabled,t.mask=e.mask,t.func=e.func,t.funcRef=e.funcRef,t.funcMask=e.funcMask,t.opStencilFail=e.opStencilFail,t.opDepthFail=e.opDepthFail,t.opStencilDepthPass=e.opStencilDepthPass,t.backFunc=e.backFunc,t.backOpStencilFail=e.backOpStencilFail,t.backOpDepthFail=e.backOpDepthFail,t.backOpStencilDepthPass=e.backOpStencilDepthPass}return t.render(t.subMeshes[0],e,t),!0}if(n&&this._depthBlitMesh){let e=this._depthBlitMesh;if(e.subMeshes.length>0&&this._depthBlit?.isReady(e,!1,e.subMeshes[0]))return this._scene.getEngine().setAlphaMode(0),e.render(e.subMeshes[0],!1,e),!0}return!0}},sl=!1;ae(),sl||(sl=!0,t(e=>new ol(e))),et();var cl=.28209479177387814,ll=3,ul=1.5625;function w(e){let t=e.version??1;if(typeof t!=`number`||!Number.isInteger(t)||t<1||t>ll)throw Error(`Unsupported SOG version ${String(t)}. Supported versions are integers from 1 to ${ll}.`);return t}function dl(e,t,n,r){if(!t?.codebook){if(r||t)throw Error(`Missing codebook in SOG version ${n} ${e} data.`);return}let i=t.codebook;if(!(n<3)&&(!Array.isArray(i)||i.length<256||!i.slice(0,256).every(e=>typeof e==`number`&&Number.isFinite(e))))throw Error(`Invalid SOG ${e} codebook: 256 finite entries are required.`)}function W(e,t=w(e)){t<2||(dl(`scales`,e.scales,t,!0),dl(`sh0`,e.sh0,t,!0),dl(`shN`,e.shN,t,!1))}function eu(e,t,n,r){let i=(e-128)/127,a=(t-128)/127,o=(n-128)/127,s=Math.hypot(i,a,o),c=Math.PI/2*s,l=s>0?Math.sin(c)/s:0;r[0]=Math.cos(c),r[1]=i*l,r[2]=a*l,r[3]=o*l}async function G(e,t,n){return await new Promise((r,i)=>{let a=n.createCanvasImage(),o;if(!a)throw Error(`Failed to create ImageBitmap`);if(a.onload=()=>{try{let e=n.createCanvas(a.width,a.height);if(!e)throw Error(`Failed to create canvas`);let t=e.getContext(`2d`);if(!t)throw Error(`Failed to get 2D context`);t.drawImage(a,0,0);let i=t.getImageData(0,0,e.width,e.height);r({bits:new Uint8Array(i.data.buffer),width:i.width,height:i.height})}catch(e){i(`Error loading image ${a.src} with exception: ${e}`)}},a.onerror=e=>{i(`Error loading image ${a.src} with exception: ${e}`)},a.crossOrigin=`anonymous`,typeof e==`string`){if(!t)throw Error(`filename is required when using a URL`);a.src=e+t}else{let t=new Blob([e],{type:`image/webp`});o=URL.createObjectURL(t),a.src=o}})}async function tu(e,t,n){let r=w(e);W(e,r);let i=e.count?e.count:e.means.shape[0],a=r>=3?ul:void 0,o=new ArrayBuffer(32*i),s=new Float32Array(o),c=new Float32Array(o),l=new Uint8ClampedArray(o),u=new Uint8ClampedArray(o),d=e=>Math.sign(e)*(Math.exp(Math.abs(e))-1),p=t[0].bits,m=t[1].bits;if(!Array.isArray(e.means.mins)||!Array.isArray(e.means.maxs))throw Error(`Missing arrays in SOG data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=e.means.mins[r],a=e.means.maxs[r],o=m[n+r],c=p[n+r],l=o<<8|c,u=f.Lerp(i,a,l/65535);s[t*8+r]=d(u)}}let h=t[2].bits;if(r>=2){if(!e.scales.codebook)throw Error(`Missing codebook in SOG version ${r} scales data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=e.scales.codebook[h[n+r]],a=Math.exp(i);c[t*8+3+r]=a}}}else{if(!Array.isArray(e.scales.mins)||!Array.isArray(e.scales.maxs))throw Error(`Missing arrays in SOG scales data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=h[n+r],a=f.Lerp(e.scales.mins[r],e.scales.maxs[r],i/255),o=Math.exp(a);c[t*8+3+r]=o}}}let g=t[4].bits;if(r>=2){if(!e.sh0.codebook)throw Error(`Missing codebook in SOG version ${r} sh0 data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=.5+e.sh0.codebook[g[n+r]]*cl;l[t*32+24+r]=Math.max(0,Math.min(255,Math.round(255*i)))}if(r>=3){let e=g[n+3]/204;l[t*32+24+3]=Math.round(255*e*e/ul)}else l[t*32+24+3]=g[n+3]}}else{if(!Array.isArray(e.sh0.mins)||!Array.isArray(e.sh0.maxs))throw Error(`Missing arrays in SOG sh0 data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<4;r++){let i=e.sh0.mins[r],a=e.sh0.maxs[r],o=g[n+r],s=f.Lerp(i,a,o/255),c;c=r<3?.5+s*cl:1/(1+Math.exp(-s)),l[t*32+24+r]=Math.max(0,Math.min(255,Math.round(255*c)))}}}let _=e=>(e/255-.5)*2/Math.SQRT2,v=t[3].bits,y=[0,0,0,0];for(let e=0;e<i;e++){if(r>=3){eu(v[e*4+0],v[e*4+1],v[e*4+2],y),u[e*32+28+0]=y[0]*127.5+127.5,u[e*32+28+1]=y[1]*127.5+127.5,u[e*32+28+2]=y[2]*127.5+127.5,u[e*32+28+3]=y[3]*127.5+127.5;continue}let t=v[e*4+0],n=v[e*4+1],i=v[e*4+2],a=v[e*4+3],o=_(t),s=_(n),c=_(i),l=a-252,d=o*o+s*s+c*c,f=Math.sqrt(Math.max(0,1-d)),p;switch(l){case 0:p=[f,o,s,c];break;case 1:p=[o,f,s,c];break;case 2:p=[o,s,f,c];break;case 3:p=[o,s,c,f];break;default:throw Error(`Invalid quaternion mode`)}u[e*32+28+0]=p[0]*127.5+127.5,u[e*32+28+1]=p[1]*127.5+127.5,u[e*32+28+2]=p[2]*127.5+127.5,u[e*32+28+3]=p[3]*127.5+127.5}if(e.shN){let s=e.shN.bands?(e.shN.bands+1)**2-1:e.shN.shape[1]/3,c=e.shN.bands!==void 0&&e.shN.bands!==null?e.shN.bands:Math.round(Math.sqrt(s+1)-1),l=t[5].bits,u=t[6].bits,d=t[5].width,p=s*3,m=Math.ceil(p/16),h=n.getEngine().getCaps().maxTextureSize,g=Math.ceil(i/h),_=tt(m,g*h*4*4);if(r>=2){if(!e.shN.codebook)throw Error(`Missing codebook in SOG version ${r} shN data.`);for(let t=0;t<i;t++){let n=u[t*4+0]+(u[t*4+1]<<8);r>=3&&(n+=u[t*4+2]<<16);let i=n%64*s,a=Math.floor(n/64);for(let n=0;n<s;n++)for(let r=0;r<3;r++){let o=n*3+r,s=_[Math.floor(o/16)],c=o%16,u=t*16,f=e.shN.codebook[l[(i+n)*4+r+a*d*4]]*127.5+127.5;s[c+u]=Math.max(0,Math.min(255,f))}}}else for(let t=0;t<i;t++){let n=u[t*4+0]+(u[t*4+1]<<8),r=n%64*s,i=Math.floor(n/64),a=e.shN.mins,o=e.shN.maxs;for(let e=0;e<3;e++)for(let n=0;n<s/3;n++){let s=n*3+e,c=_[Math.floor(s/16)],u=s%16,p=t*16,m=f.Lerp(a,o,l[(r+n)*4+e+i*d*4]/255)*127.5+127.5;c[u+p]=Math.max(0,Math.min(255,m))}}return await new Promise(t=>{t({mode:0,data:o,hasVertexColors:!1,sh:_,shDegree:c,trainedWithAntialiasing:e.model===`antialiased`,opacityScale:a})})}return await new Promise(t=>{t({mode:0,data:o,hasVertexColors:!1,trainedWithAntialiasing:e.model===`antialiased`,opacityScale:a})})}async function nu(e,t,n){let r,i;if(e instanceof Map){i=e;let t=i.get(`meta.json`);if(!t)throw Error(`meta.json not found in files Map`);r=JSON.parse(new TextDecoder().decode(t))}else r=e;W(r,w(r));let a=[...r.means.files,...r.scales.files,...r.quats.files,...r.sh0.files];r.shN&&a.push(...r.shN.files);let o=await Promise.all(a.map(async e=>i&&i.has(e)?await G(i.get(e),e,n.getEngine()):await G(t,e,n.getEngine())));return await tu(r,o,n)}function ru(e,t){return function(e,t,n,r){let i=new F(t,n,r,M.TEXTUREFORMAT_RGBA,e,!1,!1,M.TEXTURE_NEAREST_SAMPLINGMODE,M.TEXTURETYPE_UNSIGNED_BYTE,M.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY);return i.wrapU=M.TEXTURE_CLAMP_ADDRESSMODE,i.wrapV=M.TEXTURE_CLAMP_ADDRESSMODE,i}(e,t.bits,t.width,t.height)}async function iu(e,t,n){let r=n.getEngine();if(typeof createImageBitmap==`function`)try{let i=t.toLowerCase().endsWith(`.png`)?`image/png`:`image/webp`,a;if(typeof e==`string`){let n=await j.LoadFileAsync(e+t,!0);a=new Blob([n],{type:i})}else a=new Blob([e],{type:i});let o=await createImageBitmap(a,{premultiplyAlpha:`none`,colorSpaceConversion:`none`});try{let e=new F(null,o.width,o.height,M.TEXTUREFORMAT_RGBA,n,!1,!1,M.TEXTURE_NEAREST_SAMPLINGMODE,M.TEXTURETYPE_UNSIGNED_BYTE);e.wrapU=M.TEXTURE_CLAMP_ADDRESSMODE,e.wrapV=M.TEXTURE_CLAMP_ADDRESSMODE;let t=e.getInternalTexture();return t&&r.updateDynamicTexture(t,o,!1,!1),e}finally{o.close()}}catch{}return ru(n,await G(e,t,r))}async function K(e,t,n,r=!0,i,a){let o,s;if(e instanceof Map){s=e;let t=s.get(`meta.json`);if(!t)throw Error(`meta.json not found in files Map`);o=JSON.parse(new TextDecoder().decode(t))}else o=e;let c=w(o);W(o,c);let l=async e=>s&&s.has(e)?await G(s.get(e),e,n.getEngine()):i?await G(new Uint8Array(await i.loadFileAsync(t+e,a)),e,n.getEngine()):await G(t,e,n.getEngine()),u=async e=>s&&s.has(e)?await iu(s.get(e),e,n):i?await iu(new Uint8Array(await i.loadFileAsync(t+e,a)),e,n):await iu(t,e,n),d=[...o.scales.files,...o.quats.files,...o.sh0.files,...o.shN?.files??[]],p,m,h,g,_=null,v;if(r){let[e,t]=await Promise.all([Promise.all(o.means.files.map(l)),Promise.all(d.map(u))]);_=[e[0],e[1]],v=t,p=ru(n,e[0]),m=ru(n,e[1]),h=e[0].width,g=e[0].height}else{let[e,t]=await Promise.all([Promise.all(o.means.files.map(u)),Promise.all(d.map(u))]);v=t,p=e[0],m=e[1];let n=p.getSize();h=n.width,g=n.height}let y=o.count??o.means.shape[0],b=h*g;if(b<y)throw Error(`SOG texture contains ${b} texels, but metadata references ${y} splats.`);let x=v[0],S=v[1],C=v[2],U,T,E=0,D=0,O;if(o.shN&&v.length>=5&&(U=v[3],T=v[4],E=o.shN.bands?(o.shN.bands+1)**2-1:o.shN.shape[1]/3,D=o.shN.bands??Math.round(Math.sqrt(E+1)-1)),c>=2){let e=new Float32Array(768);o.scales.codebook&&e.set(o.scales.codebook.slice(0,256),0),o.sh0.codebook&&e.set(o.sh0.codebook.slice(0,256),256),o.shN?.codebook&&e.set(o.shN.codebook.slice(0,256),512),O=new F(e,768,1,M.TEXTUREFORMAT_R,n,!1,!1,M.TEXTURE_NEAREST_SAMPLINGMODE,M.TEXTURETYPE_FLOAT,M.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY),O.wrapU=M.TEXTURE_CLAMP_ADDRESSMODE,O.wrapV=M.TEXTURE_CLAMP_ADDRESSMODE}let k=o.means.mins,A=o.means.maxs,j={version:c>=3?3:c===2?2:1,splatCount:y,shDegree:D,meansTextureL:p,meansTextureU:m,scalesTexture:x,quatsTexture:S,sh0Texture:C,shCentroidsTexture:U,shLabelsTexture:T,codebookTexture:O,meansMin:[k[0],k[1],k[2]],meansMax:[A[0],A[1],A[2]],scalesMin:Array.isArray(o.scales.mins)?[o.scales.mins[0],o.scales.mins[1],o.scales.mins[2]]:void 0,scalesMax:Array.isArray(o.scales.maxs)?[o.scales.maxs[0],o.scales.maxs[1],o.scales.maxs[2]]:void 0,sh0Min:Array.isArray(o.sh0.mins)?[o.sh0.mins[0],o.sh0.mins[1],o.sh0.mins[2],o.sh0.mins[3]]:void 0,sh0Max:Array.isArray(o.sh0.maxs)?[o.sh0.maxs[0],o.sh0.maxs[1],o.sh0.maxs[2],o.sh0.maxs[3]]:void 0,shnMin:typeof o.shN?.mins==`number`?o.shN.mins:void 0,shnMax:typeof o.shN?.maxs==`number`?o.shN.maxs:void 0,shCoeffCount:E,positions:_?function(e,t,n,r){let i=e=>Math.sign(e)*(Math.exp(Math.abs(e))-1);if(!Array.isArray(e.means.mins)||!Array.isArray(e.means.maxs))throw Error(`Missing arrays in SOG data.`);let a=new Float32Array(r*4);for(let o=0;o<r;o++){let r=o*4;for(let s=0;s<3;s++){let c=n[r+s]<<8|t[r+s],l=f.Lerp(e.means.mins[s],e.means.maxs[s],c/65535);a[o*4+s]=i(l)}a[o*4+3]=1}return a}(o,_[0].bits,_[1].bits,y):new Float32Array};return{mode:0,data:new ArrayBuffer(0),hasVertexColors:!1,shDegree:D,sogTextures:j,trainedWithAntialiasing:o.model===`antialiased`}}var q=`precision highp float;
attribute vec3 position;
void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,au=`precision highp float;
precision highp int;

uniform sampler2D sogMeansLTex;
uniform sampler2D sogMeansUTex;
uniform sampler2D sogScalesTex;
uniform sampler2D sogQuatsTex;
uniform sampler2D sogSh0Tex;
uniform sampler2D sogCodebookTex;

uniform vec3 sogMeansMin;
uniform vec3 sogMeansMax;
uniform vec3 sogScalesMin;
uniform vec3 sogScalesMax;
uniform vec4 sogSh0Min;
uniform vec4 sogSh0Max;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;

layout(location = 0) out vec4 glFragData[4];

mat3 transposeM(mat3 m) {
    return mat3(m[0][0], m[1][0], m[2][0], m[0][1], m[1][1], m[2][1], m[0][2], m[1][2], m[2][2]);
}

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int k = global - uOffset + uSourceOffset;
    ivec2 src = ivec2(k - (k / uSrcWidth) * uSrcWidth, k / uSrcWidth);

    vec3 mL = texelFetch(sogMeansLTex, src, 0).xyz;
    vec3 mU = texelFetch(sogMeansUTex, src, 0).xyz;
    vec3 sRaw = texelFetch(sogScalesTex, src, 0).xyz;
    vec4 qRaw = texelFetch(sogQuatsTex, src, 0);
    vec4 c0 = texelFetch(sogSh0Tex, src, 0);

    // Position: q16 = (u<<8)|l normalized; n = lerp(min,max,q16); pos = sign(n)*(exp(|n|)-1)
    vec3 q16 = (mU * 256.0 + mL) * (255.0 / 65535.0);
    vec3 nPos = mix(sogMeansMin, sogMeansMax, q16);
    vec3 center = sign(nPos) * (exp(abs(nPos)) - vec3(1.0));

    // Scale (v1: lerp+exp ; v2+: codebook lookup)
    vec3 splatScale;
    if (uVersion >= 2) {
        vec3 sIdx = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.x), 0), 0).r);
        splatScale.y = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.y), 0), 0).r);
        splatScale.z = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(sogScalesMin, sogScalesMax, sRaw));
    }

    // Quaternion (v1/v2: largest-omitted, mode in alpha as 252 + omitted-index ; v3: 24-bit exponential map in RGB)
    vec4 quat;
    if (uVersion >= 3) {
        vec3 qp = (floor(qRaw.xyz * 255.0 + 0.5) - vec3(128.0)) / 127.0;
        float qr = length(qp);
        float qTheta = 1.5707963267948966 * qr;
        float qk = qr > 0.0 ? sin(qTheta) / qr : 0.0;
        quat = vec4(cos(qTheta), qp * qk);
    } else {
        const float invSqrt2 = 0.70710678118;
        vec3 qabc = (qRaw.xyz - vec3(0.5)) * 2.0 * invSqrt2;
        int qMode = int(qRaw.w * 255.0 + 0.5) - 252;
        float qd = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    float qw = quat.x, qx = quat.y, qy = quat.z, qz = quat.w;
    mat3 R = mat3(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );
    mat3 S2 = mat3(
        4.0 * splatScale.x * splatScale.x, 0.0, 0.0,
        0.0, 4.0 * splatScale.y * splatScale.y, 0.0,
        0.0, 0.0, 4.0 * splatScale.z * splatScale.z
    );
    mat3 Sigma = R * S2 * transposeM(R);

    // Color (sh0)
    const float SH_C0 = 0.28209479177387814;
    vec3 colRgb;
    float colA;
    if (uVersion >= 2) {
        vec3 c3;
        c3.x = texelFetch(sogCodebookTex, ivec2(256 + int(c0.x * 255.0 + 0.5), 0), 0).r;
        c3.y = texelFetch(sogCodebookTex, ivec2(256 + int(c0.y * 255.0 + 0.5), 0), 0).r;
        c3.z = texelFetch(sogCodebookTex, ivec2(256 + int(c0.z * 255.0 + 0.5), 0), 0).r;
        colRgb = vec3(0.5) + c3 * SH_C0;
        if (uVersion >= 3) {
            // v3 opacity is (a / 204)^2 and can reach 1.5625: kept unclamped (half-float color target), the final blend alpha is clamped when drawing
            float a3 = c0.w * 255.0 / 204.0;
            colA = a3 * a3;
        } else {
            colA = c0.w;
        }
    } else {
        vec4 cLerp = mix(sogSh0Min, sogSh0Max, c0);
        colRgb = vec3(0.5) + cLerp.xyz * SH_C0;
        colA = 1.0 / (1.0 + exp(-cLerp.w));
    }

    glFragData[0] = vec4(center, 1.0);
    glFragData[1] = vec4(Sigma[0][0], Sigma[0][1], Sigma[0][2], Sigma[1][1]);
    glFragData[2] = vec4(Sigma[1][2], Sigma[2][2], 0.0, 0.0);
    glFragData[3] = vec4(clamp(colRgb, 0.0, 1.0), colA);
}
`,J=`
attribute position : vec3<f32>;
@vertex
fn main(input : VertexInputs) -> FragmentInputs {
    vertexOutputs.position = vec4<f32>(input.position.xy, 0.0, 1.0);
}
`,ou=`
var sogMeansLTexSampler : sampler;
var sogMeansLTex : texture_2d<f32>;
var sogMeansUTexSampler : sampler;
var sogMeansUTex : texture_2d<f32>;
var sogScalesTexSampler : sampler;
var sogScalesTex : texture_2d<f32>;
var sogQuatsTexSampler : sampler;
var sogQuatsTex : texture_2d<f32>;
var sogSh0TexSampler : sampler;
var sogSh0Tex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogMeansMin : vec3<f32>;
uniform sogMeansMax : vec3<f32>;
uniform sogScalesMin : vec3<f32>;
uniform sogScalesMax : vec3<f32>;
uniform sogSh0Min : vec4<f32>;
uniform sogSh0Max : vec4<f32>;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let k : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;
    let src : vec2<i32> = vec2<i32>(k - (k / uniforms.uSrcWidth) * uniforms.uSrcWidth, k / uniforms.uSrcWidth);

    let mL : vec3<f32> = textureLoad(sogMeansLTex, src, 0).xyz;
    let mU : vec3<f32> = textureLoad(sogMeansUTex, src, 0).xyz;
    let sRaw : vec3<f32> = textureLoad(sogScalesTex, src, 0).xyz;
    let qRaw : vec4<f32> = textureLoad(sogQuatsTex, src, 0);
    let c0 : vec4<f32> = textureLoad(sogSh0Tex, src, 0);

    let q16 : vec3<f32> = (mU * 256.0 + mL) * (255.0 / 65535.0);
    let nPos : vec3<f32> = mix(uniforms.sogMeansMin, uniforms.sogMeansMax, q16);
    let center : vec3<f32> = sign(nPos) * (exp(abs(nPos)) - vec3<f32>(1.0));

    var splatScale : vec3<f32>;
    if (uniforms.uVersion >= 2) {
        let sIdx : vec3<f32> = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.x), 0), 0).r);
        splatScale.y = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.y), 0), 0).r);
        splatScale.z = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(uniforms.sogScalesMin, uniforms.sogScalesMax, sRaw));
    }

    var quat : vec4<f32>;
    if (uniforms.uVersion >= 3) {
        let qp : vec3<f32> = (floor(qRaw.xyz * 255.0 + 0.5) - vec3<f32>(128.0)) / 127.0;
        let qr : f32 = length(qp);
        let qTheta : f32 = 1.5707963267948966 * qr;
        var qk : f32 = 0.0;
        if (qr > 0.0) {
            qk = sin(qTheta) / qr;
        }
        quat = vec4<f32>(cos(qTheta), qp * qk);
    } else {
        let invSqrt2 : f32 = 0.70710678118;
        let qabc : vec3<f32> = (qRaw.xyz - vec3<f32>(0.5)) * 2.0 * invSqrt2;
        let qMode : i32 = i32(qRaw.w * 255.0 + 0.5) - 252;
        let qd : f32 = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4<f32>(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4<f32>(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4<f32>(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4<f32>(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    let qw : f32 = quat.x;
    let qx : f32 = quat.y;
    let qy : f32 = quat.z;
    let qz : f32 = quat.w;
    let R : mat3x3<f32> = mat3x3<f32>(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );
    let S2 : mat3x3<f32> = mat3x3<f32>(
        4.0 * splatScale.x * splatScale.x, 0.0, 0.0,
        0.0, 4.0 * splatScale.y * splatScale.y, 0.0,
        0.0, 0.0, 4.0 * splatScale.z * splatScale.z
    );
    let Sigma : mat3x3<f32> = R * S2 * transpose(R);

    let SH_C0 : f32 = 0.28209479177387814;
    var colRgb : vec3<f32>;
    var colA : f32;
    if (uniforms.uVersion >= 2) {
        var c3 : vec3<f32>;
        c3.x = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.x * 255.0 + 0.5), 0), 0).r;
        c3.y = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.y * 255.0 + 0.5), 0), 0).r;
        c3.z = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.z * 255.0 + 0.5), 0), 0).r;
        colRgb = vec3<f32>(0.5) + c3 * SH_C0;
        if (uniforms.uVersion >= 3) {
            // v3 opacity is (a / 204)^2 and can reach 1.5625: kept unclamped (half-float color target), the final blend alpha is clamped when drawing
            let a3 : f32 = c0.w * 255.0 / 204.0;
            colA = a3 * a3;
        } else {
            colA = c0.w;
        }
    } else {
        let cLerp : vec4<f32> = mix(uniforms.sogSh0Min, uniforms.sogSh0Max, c0);
        colRgb = vec3<f32>(0.5) + cLerp.xyz * SH_C0;
        colA = 1.0 / (1.0 + exp(-cLerp.w));
    }

    fragmentOutputs.fragData0 = vec4<f32>(center, 1.0);
    fragmentOutputs.fragData1 = vec4<f32>(Sigma[0][0], Sigma[0][1], Sigma[0][2], Sigma[1][1]);
    fragmentOutputs.fragData2 = vec4<f32>(Sigma[1][2], Sigma[2][2], 0.0, 0.0);
    fragmentOutputs.fragData3 = vec4<f32>(clamp(colRgb, vec3<f32>(0.0), vec3<f32>(1.0)), colA);
}
`,su=`gsSogRotDecodeToWorkBuffer`,cu=`precision highp float;
precision highp int;

uniform sampler2D sogScalesTex;
uniform sampler2D sogQuatsTex;
uniform sampler2D sogCodebookTex;

uniform vec3 sogScalesMin;
uniform vec3 sogScalesMax;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;

layout(location = 0) out vec4 glFragData[3];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int k = global - uOffset + uSourceOffset;
    ivec2 src = ivec2(k - (k / uSrcWidth) * uSrcWidth, k / uSrcWidth);

    vec3 sRaw = texelFetch(sogScalesTex, src, 0).xyz;
    vec4 qRaw = texelFetch(sogQuatsTex, src, 0);

    vec3 splatScale;
    if (uVersion >= 2) {
        vec3 sIdx = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.x), 0), 0).r);
        splatScale.y = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.y), 0), 0).r);
        splatScale.z = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(sogScalesMin, sogScalesMax, sRaw));
    }

    vec4 quat;
    if (uVersion >= 3) {
        vec3 qp = (floor(qRaw.xyz * 255.0 + 0.5) - vec3(128.0)) / 127.0;
        float qr = length(qp);
        float qTheta = 1.5707963267948966 * qr;
        float qk = qr > 0.0 ? sin(qTheta) / qr : 0.0;
        quat = vec4(cos(qTheta), qp * qk);
    } else {
        const float invSqrt2 = 0.70710678118;
        vec3 qabc = (qRaw.xyz - vec3(0.5)) * 2.0 * invSqrt2;
        int qMode = int(qRaw.w * 255.0 + 0.5) - 252;
        float qd = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    float qw = quat.x, qx = quat.y, qy = quat.z, qz = quat.w;
    mat3 R = mat3(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );

    glFragData[0] = vec4(R[0], R[1].x);
    glFragData[1] = vec4(R[1].y, R[1].z, R[2].x, R[2].y);
    glFragData[2] = vec4(R[2].z, 2.0 * splatScale.x, 2.0 * splatScale.y, 2.0 * splatScale.z);
}
`,lu=`
var sogScalesTexSampler : sampler;
var sogScalesTex : texture_2d<f32>;
var sogQuatsTexSampler : sampler;
var sogQuatsTex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogScalesMin : vec3<f32>;
uniform sogScalesMax : vec3<f32>;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let k : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;
    let src : vec2<i32> = vec2<i32>(k - (k / uniforms.uSrcWidth) * uniforms.uSrcWidth, k / uniforms.uSrcWidth);

    let sRaw : vec3<f32> = textureLoad(sogScalesTex, src, 0).xyz;
    let qRaw : vec4<f32> = textureLoad(sogQuatsTex, src, 0);

    var splatScale : vec3<f32>;
    if (uniforms.uVersion >= 2) {
        let sIdx : vec3<f32> = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.x), 0), 0).r);
        splatScale.y = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.y), 0), 0).r);
        splatScale.z = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(uniforms.sogScalesMin, uniforms.sogScalesMax, sRaw));
    }

    var quat : vec4<f32>;
    if (uniforms.uVersion >= 3) {
        let qp : vec3<f32> = (floor(qRaw.xyz * 255.0 + 0.5) - vec3<f32>(128.0)) / 127.0;
        let qr : f32 = length(qp);
        let qTheta : f32 = 1.5707963267948966 * qr;
        var qk : f32 = 0.0;
        if (qr > 0.0) {
            qk = sin(qTheta) / qr;
        }
        quat = vec4<f32>(cos(qTheta), qp * qk);
    } else {
        let invSqrt2 : f32 = 0.70710678118;
        let qabc : vec3<f32> = (qRaw.xyz - vec3<f32>(0.5)) * 2.0 * invSqrt2;
        let qMode : i32 = i32(qRaw.w * 255.0 + 0.5) - 252;
        let qd : f32 = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4<f32>(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4<f32>(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4<f32>(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4<f32>(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    let qw : f32 = quat.x;
    let qx : f32 = quat.y;
    let qy : f32 = quat.z;
    let qz : f32 = quat.w;
    let R : mat3x3<f32> = mat3x3<f32>(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );

    fragmentOutputs.fragData0 = vec4<f32>(R[0], R[1].x);
    fragmentOutputs.fragData1 = vec4<f32>(R[1].y, R[1].z, R[2].x, R[2].y);
    fragmentOutputs.fragData2 = vec4<f32>(R[2].z, 2.0 * splatScale.x, 2.0 * splatScale.y, 2.0 * splatScale.z);
}
`,uu=`gsSogShDecodeToWorkBuffer`,du=`precision highp float;
precision highp int;

uniform sampler2D sogShLabelsTex;
uniform sampler2D sogShCentroidsTex;
uniform sampler2D sogCodebookTex;
uniform float sogShnMin;
uniform float sogShnMax;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;
uniform int uCoeffs;
uniform int uShTextureIndex;

layout(location = 0) out uvec4 outSh;

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int kLocal = global - uOffset + uSourceOffset;

    // Label for this source splat (16-bit in r,g for v2 ; 24-bit in r,g,b for v3), indexed over the labels texture's own width.
    ivec2 lsz = textureSize(sogShLabelsTex, 0);
    ivec2 lsrc = ivec2(kLocal - (kLocal / lsz.x) * lsz.x, kLocal / lsz.x);
    vec4 labelRaw = texelFetch(sogShLabelsTex, lsrc, 0);
    int n = int(labelRaw.r * 255.0 + 0.5) + int(labelRaw.g * 255.0 + 0.5) * 256;
    if (uVersion >= 3) {
        n += int(labelRaw.b * 255.0 + 0.5) * 65536;
    }
    int u = (n - (n / 64) * 64) * uCoeffs;
    int v = n / 64;

    uint packed0 = 0u;
    uint packed1 = 0u;
    uint packed2 = 0u;
    uint packed3 = 0u;

    for (int b = 0; b < 16; b++) {
        int s = uShTextureIndex * 16 + b; // flat SH scalar index
        int kc = s / 3;                    // higher-order coefficient (0-based)
        int j = s - kc * 3;                // channel (0=r,1=g,2=b)
        float byteVal = 128.0;             // neutral (decompose(128) ~= 0)
        if (kc < uCoeffs) {
            vec4 centroidRaw = texelFetch(sogShCentroidsTex, ivec2(u + kc, v), 0);
            float ch = (j == 0) ? centroidRaw.r : ((j == 1) ? centroidRaw.g : centroidRaw.b);
            float coeff;
            if (uVersion >= 2) {
                int cidx = int(ch * 255.0 + 0.5);
                coeff = texelFetch(sogCodebookTex, ivec2(512 + cidx, 0), 0).r;
            } else {
                coeff = mix(sogShnMin, sogShnMax, ch);
            }
            byteVal = clamp(coeff * 127.5 + 127.5, 0.0, 255.0);
        }
        uint bv = uint(byteVal + 0.5);
        int comp = b / 4;
        uint contrib = bv << uint((b - comp * 4) * 8);
        if (comp == 0) { packed0 |= contrib; }
        else if (comp == 1) { packed1 |= contrib; }
        else if (comp == 2) { packed2 |= contrib; }
        else { packed3 |= contrib; }
    }
    outSh = uvec4(packed0, packed1, packed2, packed3);
}
`,ed=`
var sogShLabelsTexSampler : sampler;
var sogShLabelsTex : texture_2d<f32>;
var sogShCentroidsTexSampler : sampler;
var sogShCentroidsTex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogShnMin : f32;
uniform sogShnMax : f32;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;
uniform uCoeffs : i32;
uniform uShTextureIndex : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let kLocal : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;

    let lsz : vec2<i32> = vec2<i32>(textureDimensions(sogShLabelsTex, 0));
    let lsrc : vec2<i32> = vec2<i32>(kLocal - (kLocal / lsz.x) * lsz.x, kLocal / lsz.x);
    let labelRaw : vec4<f32> = textureLoad(sogShLabelsTex, lsrc, 0);
    var n : i32 = i32(labelRaw.r * 255.0 + 0.5) + i32(labelRaw.g * 255.0 + 0.5) * 256;
    if (uniforms.uVersion >= 3) {
        n = n + i32(labelRaw.b * 255.0 + 0.5) * 65536;
    }
    let u : i32 = (n - (n / 64) * 64) * uniforms.uCoeffs;
    let v : i32 = n / 64;

    var packed : array<u32, 4> = array<u32, 4>(0u, 0u, 0u, 0u);

    for (var b : i32 = 0; b < 16; b = b + 1) {
        let s : i32 = uniforms.uShTextureIndex * 16 + b;
        let kc : i32 = s / 3;
        let j : i32 = s - kc * 3;
        var byteVal : f32 = 128.0;
        if (kc < uniforms.uCoeffs) {
            let centroidRaw : vec4<f32> = textureLoad(sogShCentroidsTex, vec2<i32>(u + kc, v), 0);
            var ch : f32 = centroidRaw.b;
            if (j == 0) { ch = centroidRaw.r; } else if (j == 1) { ch = centroidRaw.g; }
            var coeff : f32;
            if (uniforms.uVersion >= 2) {
                let cidx : i32 = i32(ch * 255.0 + 0.5);
                coeff = textureLoad(sogCodebookTex, vec2<i32>(512 + cidx, 0), 0).r;
            } else {
                coeff = mix(uniforms.sogShnMin, uniforms.sogShnMax, ch);
            }
            byteVal = clamp(coeff * 127.5 + 127.5, 0.0, 255.0);
        }
        let bv : u32 = u32(byteVal + 0.5);
        let comp : i32 = b / 4;
        packed[comp] = packed[comp] | (bv << u32((b - comp * 4) * 8));
    }
    fragmentOutputs.fragData0 = vec4<u32>(packed[0], packed[1], packed[2], packed[3]);
}
`,td=`gsWorkBufferRelayout`,nd=`precision highp float;
precision highp int;

uniform sampler2D uMapTex;
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uSrc2;
uniform sampler2D uSrc3;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
// Region-scoped relayout (hosted compound atlas), both default 0 (standalone square path unchanged):
//   uSrcBaseOffset — added to the map's (region-local) source index so pass 1 reads the correct GLOBAL atlas texel.
//   uDstBaseRow    — subtracted from the atlas destination row so pass 2's identity copy reads the region-local temp.
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out vec4 glFragData[4];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    glFragData[0] = texelFetch(uSrc0, s, 0);
    glFragData[1] = texelFetch(uSrc1, s, 0);
    glFragData[2] = texelFetch(uSrc2, s, 0);
    glFragData[3] = texelFetch(uSrc3, s, 0);
}
`,rd=`gsWorkBufferShCopy`,id=`precision highp float;
precision highp int;
precision highp usampler2D;

uniform sampler2D uMapTex;
uniform usampler2D uSrcSh;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out uvec4 outSh;

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    outSh = texelFetch(uSrcSh, s, 0);
}
`,ad=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
// Integer source sampled via textureLoad only — NO paired sampler (a sampler on a Uint texture fails WebGPU
// validation: "None of the supported sample types (Uint)"). Mirrors the draw shader's shTexture0 declaration.
var uSrcSh : texture_2d<u32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    // Wrap in an explicit vec4<u32> so the WGSL processor emits an integer fragData location (its detection keys
    // off a literal vec4<u32>/vec4u in the assignment; a bare textureLoad(...) would default to vec4<f32>).
    fragmentOutputs.fragData0 = vec4<u32>(textureLoad(uSrcSh, s, 0));
}
`,od=`gsWorkBufferRotCopy`,sd=`precision highp float;
precision highp int;

uniform sampler2D uMapTex;
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uSrc2;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out vec4 glFragData[3];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    glFragData[0] = texelFetch(uSrc0, s, 0);
    glFragData[1] = texelFetch(uSrc1, s, 0);
    glFragData[2] = texelFetch(uSrc2, s, 0);
}
`,cd=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
var uSrc0Sampler : sampler;
var uSrc0 : texture_2d<f32>;
var uSrc1Sampler : sampler;
var uSrc1 : texture_2d<f32>;
var uSrc2Sampler : sampler;
var uSrc2 : texture_2d<f32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    fragmentOutputs.fragData0 = textureLoad(uSrc0, s, 0);
    fragmentOutputs.fragData1 = textureLoad(uSrc1, s, 0);
    fragmentOutputs.fragData2 = textureLoad(uSrc2, s, 0);
}
`,ld=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
var uSrc0Sampler : sampler;
var uSrc0 : texture_2d<f32>;
var uSrc1Sampler : sampler;
var uSrc1 : texture_2d<f32>;
var uSrc2Sampler : sampler;
var uSrc2 : texture_2d<f32>;
var uSrc3Sampler : sampler;
var uSrc3 : texture_2d<f32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
// Region-scoped relayout (hosted compound atlas), both default 0 (standalone square path unchanged).
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    fragmentOutputs.fragData0 = textureLoad(uSrc0, s, 0);
    fragmentOutputs.fragData1 = textureLoad(uSrc1, s, 0);
    fragmentOutputs.fragData2 = textureLoad(uSrc2, s, 0);
    fragmentOutputs.fragData3 = textureLoad(uSrc3, s, 0);
}
`;function ud(e){let t=!!e.textureHalfFloatRender;return{cov:t?M.TEXTURETYPE_HALF_FLOAT:M.TEXTURETYPE_FLOAT,color:t?M.TEXTURETYPE_HALF_FLOAT:e.textureFloatRender?M.TEXTURETYPE_FLOAT:M.TEXTURETYPE_UNSIGNED_BYTE,rotation:t?M.TEXTURETYPE_HALF_FLOAT:M.TEXTURETYPE_FLOAT}}var dd=e=>e===M.TEXTURETYPE_FLOAT?16:e===M.TEXTURETYPE_HALF_FLOAT?8:4;function ef(e,t,n){let r=ud(e);return 16+2*dd(r.cov)+dd(r.color)+t*16+(n?3*dd(r.rotation):0)}var tf=class{get supportsAsyncCentersReadback(){let e=this._scene.getEngine();return e.isWebGPU?!0:!!e._gl&&typeof e._readPixelsAsync==`function`&&(e.webGLVersion??0)>=2}get textureSize(){return this._textureSize}get textures(){return this._mrt.textures}get shTextures(){return this._shMrts.map(e=>e.textures[0])}get rotationTextures(){return this._rotMrt?this._rotMrt.textures:[]}constructor(e,t,n,r,i){if(this._copyMaterial=null,this._relayoutMapData=null,this._relayoutMapTexture=null,this._backupMrt=null,this._disposed=!1,this._colorsSupportOverUnity=!0,this._readFbo=null,this._shMrts=[],this._ownsShMrts=!1,this._shMaterial=null,this._shCopyMaterial=null,this._backupShMrts=null,this._rotMrt=null,this._ownsRotMrt=!1,this._rotMaterial=null,this._rotCopyMaterial=null,this._backupRotMrt=null,this._scene=e,this._shaderLanguage=+!!e.getEngine().isWebGPU,this._capacity=Math.max(1,t),n?(this._mrt=n.mrt,this._textureSize=n.width,this._baseOffset=n.baseOffset,this._ownsMrt=!1):(this._textureSize=Math.max(1,Math.ceil(Math.sqrt(Math.max(1,t)))),this._baseOffset=0,this._ownsMrt=!0,this._mrt=this._createMrt(`gsWorkBuffer`,!0)),r&&r.textureCount>0){if(r.externalMrts)this._shMrts=r.externalMrts.slice(0,r.textureCount),this._ownsShMrts=!1;else{for(let e=0;e<r.textureCount;e++)this._shMrts.push(this._createShMrt(`gsWorkBufferSh${e}`,!0));this._ownsShMrts=!0}this._shMaterial=this._createShMaterial()}i&&(i.externalMrt?(this._rotMrt=i.externalMrt,this._ownsRotMrt=!1):(this._rotMrt=this._createRotMrt(`gsWorkBufferRot`,!0),this._ownsRotMrt=!0),this._rotMaterial=this._createRotMaterial()),this._material=this._createMaterial(),this._quad=this._createQuad(),this._quad.material=this._material,this._ownsMrt||this.isRelayoutReady()}rebindAtlas(e){this._ownsMrt||(this._mrt=e)}rebindShAtlas(e){!this._ownsShMrts&&e&&this._shMrts.length&&(this._shMrts=e.slice(0,this._shMrts.length))}rebindRotAtlas(e){!this._ownsRotMrt&&e&&this._rotMrt&&(this._rotMrt=e)}setBaseOffset(e){this._ownsMrt||(this._baseOffset=e)}get canBackup(){return this._disposed||this._ownsMrt?!1:this.isRelayoutReady()}backupRegion(){if(this._disposed||this._ownsMrt)return;if(!this.isRelayoutReady()){i.Warn(`GaussianSplattingWorkBuffer: backup skipped because the copy shaders are not ready; streamed region data may be lost on the atlas rebuild.`);return}let e=this._textureSize,t=Math.max(1,Math.floor(this._capacity/e)),n=Math.floor(this._baseOffset/e);if(this._backupMrt||=this._createMrt(`gsAtlasBackup`,!1,e,t),this._renderRelayoutPass(this._backupMrt,this._mrt.textures,this._mrt.textures[0],0,e,e,0,-n),this._shMrts.length&&this._shCopyMaterial){this._backupShMrts||=this._shMrts.map((n,r)=>this._createShMrt(`gsShAtlasBackup${r}`,!1,e,t));for(let t=0;t<this._shMrts.length;t++)this._renderShCopyPass(this._backupShMrts[t],this._shMrts[t].textures[0],this._mrt.textures[0],0,e,e,0,-n)}this._rotMrt&&this._rotCopyMaterial&&(this._backupRotMrt||=this._createRotMrt(`gsRotAtlasBackup`,!1,e,t),this._renderRotCopyPass(this._backupRotMrt,this._rotMrt.textures,this._mrt.textures[0],0,e,e,0,-n)),this._quad.material=this._material}restoreRegion(){if(this._disposed||this._ownsMrt||!this._backupMrt||!this._copyMaterial)return;let e=this._textureSize,t=Math.max(1,Math.floor(this._capacity/e)),n=Math.floor(this._baseOffset/e),r=this._scene.getEngine();r.enableScissor(0,n,e,t);try{if(this._renderRelayoutPass(this._mrt,this._backupMrt.textures,this._backupMrt.textures[0],0,e,e,0,n),this._backupShMrts&&this._shMrts.length&&this._shCopyMaterial)for(let t=0;t<this._shMrts.length&&t<this._backupShMrts.length;t++)this._renderShCopyPass(this._shMrts[t],this._backupShMrts[t].textures[0],this._mrt.textures[0],0,e,e,0,n);this._backupRotMrt&&this._rotMrt&&this._rotCopyMaterial&&this._renderRotCopyPass(this._rotMrt,this._backupRotMrt.textures,this._mrt.textures[0],0,e,e,0,n)}finally{r.disableScissor(),this._quad.material=this._material}if(this._backupMrt.dispose(),this._backupMrt=null,this._backupShMrts){for(let e of this._backupShMrts)e.dispose();this._backupShMrts=null}this._backupRotMrt?.dispose(),this._backupRotMrt=null}_createMrt(e,t,n=this._textureSize,r=this._textureSize){let i=ud(this._scene.getEngine()._caps),a=i.cov,o=i.color;this._colorsSupportOverUnity=o!==M.TEXTURETYPE_UNSIGNED_BYTE;let s=new U(e,{width:n,height:r},4,this._scene,{types:[M.TEXTURETYPE_FLOAT,a,a,o],samplingModes:[M.TEXTURE_NEAREST_SAMPLINGMODE,M.TEXTURE_NEAREST_SAMPLINGMODE,M.TEXTURE_NEAREST_SAMPLINGMODE,M.TEXTURE_NEAREST_SAMPLINGMODE],formats:[M.TEXTUREFORMAT_RGBA,M.TEXTUREFORMAT_RGBA,M.TEXTUREFORMAT_RGBA,M.TEXTUREFORMAT_RGBA],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[`${e}Centers`,`${e}CovA`,`${e}CovB`,`${e}Colors`]);return s.clearColor=new c(0,0,0,0),s.renderList=[],t&&s.onClearObservable.add(()=>{}),s}_createShMrt(e,t,n=this._textureSize,r=this._textureSize){let i=new U(e,{width:n,height:r},1,this._scene,{types:[M.TEXTURETYPE_UNSIGNED_INTEGER],formats:[M.TEXTUREFORMAT_RGBA_INTEGER],samplingModes:[M.TEXTURE_NEAREST_SAMPLINGMODE],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[e]);return i.clearColor=new c(0,0,0,0),i.renderList=[],t&&i.onClearObservable.add(()=>{}),i}_createRotMrt(e,t,n=this._textureSize,r=this._textureSize){let i=ud(this._scene.getEngine()._caps).rotation,a=new U(e,{width:n,height:r},3,this._scene,{types:[i,i,i],formats:[M.TEXTUREFORMAT_RGBA,M.TEXTUREFORMAT_RGBA,M.TEXTUREFORMAT_RGBA],samplingModes:[M.TEXTURE_NEAREST_SAMPLINGMODE,M.TEXTURE_NEAREST_SAMPLINGMODE,M.TEXTURE_NEAREST_SAMPLINGMODE],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[`${e}A`,`${e}B`,`${e}Scale`]);return a.clearColor=new c(0,0,0,0),a.renderList=[],t&&a.onClearObservable.add(()=>{}),a}_colorTargetSupportsOverUnity(){let e=this._mrt.textures[3]?.getInternalTexture()?.type;return e===void 0?this._colorsSupportOverUnity:e===M.TEXTURETYPE_HALF_FLOAT||e===M.TEXTURETYPE_FLOAT}async decodeAsync(e,t,n,r){if(this._disposed)return;if(e.version>=3&&!this._colorTargetSupportsOverUnity())throw Error(`SOG version 3 requires a half-float or float renderable color target, which this device does not support.`);let i=n??0,a=r??e.splatCount-i;if(n!==void 0||r!==void 0){if(!Number.isSafeInteger(e.splatCount)||e.splatCount<0||!Number.isSafeInteger(i)||i<0||!Number.isSafeInteger(a)||a<0||i+a>e.splatCount||!Number.isSafeInteger(t)||t<0||t+a>this._capacity)throw RangeError(`GaussianSplattingWorkBuffer: invalid source or destination decode range.`);if(a===0)return}this._applyPack(e,i,a);let o=this._shMaterial!==null&&this._shMrts.length>0;o&&this._applyShPack(e,i,a);let s=this._rotMaterial!==null&&this._rotMrt!==null;s&&this._applyRotPack(e,i,a),await new Promise(e=>{let n=()=>{if(this._disposed){e();return}if(!this._material.isReady(this._quad)||o&&!this._shMaterial.isReady(this._quad)||s&&!this._rotMaterial.isReady(this._quad)){this._scene.onBeforeRenderObservable.addOnce(n);return}let r=this._textureSize,i=this._baseOffset+t;this._material.setInt(`uOffset`,i),o&&this._shMaterial.setInt(`uOffset`,i),s&&this._rotMaterial.setInt(`uOffset`,i);let c=Math.floor(i/r),l=Math.max(1,Math.ceil((i+a)/r)-c),u=this._scene.getEngine();u.enableScissor(0,c,r,l);try{if(this._quad.material=this._material,this._mrt.renderList=[this._quad],this._mrt.render(),o){for(let e=0;e<this._shMrts.length;e++)this._shMaterial.setInt(`uShTextureIndex`,e),this._quad.material=this._shMaterial,this._shMrts[e].renderList=[this._quad],this._shMrts[e].render();this._quad.material=this._material}s&&(this._quad.material=this._rotMaterial,this._rotMrt.renderList=[this._quad],this._rotMrt.render(),this._quad.material=this._material)}finally{u.disableScissor()}e()};this._scene.onBeforeRenderObservable.addOnce(n)})}isRelayoutReady(){if(this._disposed)return!1;this._copyMaterial||=this._createCopyMaterial(),this._shMrts.length&&!this._shCopyMaterial&&(this._shCopyMaterial=this._createShCopyMaterial()),this._rotMrt&&!this._rotCopyMaterial&&(this._rotCopyMaterial=this._createRotCopyMaterial()),this._bindCopyMaterialsToAtlas();let e=this._shMrts.length===0||this._shCopyMaterial!==null&&this._shCopyMaterial.isReady(this._quad),t=!this._rotMrt||this._rotCopyMaterial!==null&&this._rotCopyMaterial.isReady(this._quad);return this._copyMaterial.isReady(this._quad)&&e&&t}_bindCopyMaterialsToAtlas(){let e=this._mrt.textures;if(this._copyMaterial&&(this._copyMaterial.setTexture(`uMapTex`,e[0]),this._copyMaterial.setTexture(`uSrc0`,e[0]),this._copyMaterial.setTexture(`uSrc1`,e[1]),this._copyMaterial.setTexture(`uSrc2`,e[2]),this._copyMaterial.setTexture(`uSrc3`,e[3])),this._shCopyMaterial&&this._shMrts.length&&(this._shCopyMaterial.setTexture(`uMapTex`,e[0]),this._shCopyMaterial.setTexture(`uSrcSh`,this._shMrts[0].textures[0])),this._rotCopyMaterial&&this._rotMrt){let t=this._rotMrt.textures;this._rotCopyMaterial.setTexture(`uMapTex`,e[0]),this._rotCopyMaterial.setTexture(`uSrc0`,t[0]),this._rotCopyMaterial.setTexture(`uSrc1`,t[1]),this._rotCopyMaterial.setTexture(`uSrc2`,t[2])}}relayoutSync(e){if(this._disposed||!this._copyMaterial)return;let t=this._textureSize,n=this._ownsMrt?t:Math.max(1,Math.floor(this._capacity/t));this._relayoutMapData||=new Float32Array(t*n);let r=this._relayoutMapData;r.fill(-1),r.set(e.subarray(0,Math.min(e.length,r.length))),this._relayoutMapTexture?this._relayoutMapTexture.update(r):this._relayoutMapTexture=new F(r,t,n,M.TEXTUREFORMAT_R,this._scene,!1,!1,M.TEXTURE_NEAREST_SAMPLINGMODE,M.TEXTURETYPE_FLOAT,M.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY);let i=this._relayoutMapTexture;if(this._ownsMrt){let e=this._createMrt(`gsRelayoutTemp`,!1);try{this._renderRelayoutPass(e,this._mrt.textures,i,1),this._renderRelayoutPass(this._mrt,e.textures,i,0)}finally{e.dispose()}if(this._shMrts.length&&this._shCopyMaterial)for(let e=0;e<this._shMrts.length;e++){let t=this._createShMrt(`gsShRelayoutTemp`,!1);try{this._renderShCopyPass(t,this._shMrts[e].textures[0],i,1),this._renderShCopyPass(this._shMrts[e],t.textures[0],i,0)}finally{t.dispose()}}if(this._rotMrt&&this._rotCopyMaterial){let e=this._createRotMrt(`gsRotRelayoutTemp`,!1);try{this._renderRotCopyPass(e,this._rotMrt.textures,i,1),this._renderRotCopyPass(this._rotMrt,e.textures,i,0)}finally{e.dispose()}}this._quad.material=this._material;return}let a=Math.floor(this._baseOffset/t),o=n,s=this._scene.getEngine(),c=this._createMrt(`gsRelayoutTemp`,!1,t,o),l=this._shMrts.length&&this._shCopyMaterial?this._shMrts.map((e,n)=>this._createShMrt(`gsShRelayoutTemp${n}`,!1,t,o)):[],u=this._rotMrt&&this._rotCopyMaterial?this._createRotMrt(`gsRotRelayoutTemp`,!1,t,o):null;try{this._renderRelayoutPass(c,this._mrt.textures,i,1,t,t,this._baseOffset,0);for(let e=0;e<l.length;e++)this._renderShCopyPass(l[e],this._shMrts[e].textures[0],i,1,t,t,this._baseOffset,0);u&&this._renderRotCopyPass(u,this._rotMrt.textures,i,1,t,t,this._baseOffset,0),s.enableScissor(0,a,t,o);try{this._renderRelayoutPass(this._mrt,c.textures,i,0,t,t,0,a);for(let e=0;e<l.length;e++)this._renderShCopyPass(this._shMrts[e],l[e].textures[0],i,0,t,t,0,a);u&&this._renderRotCopyPass(this._rotMrt,u.textures,i,0,t,t,0,a)}finally{s.disableScissor()}}finally{c.dispose();for(let e of l)e.dispose();u?.dispose(),this._quad.material=this._material}}_renderRelayoutPass(e,t,n,r,i=this._textureSize,a=this._textureSize,o=0,s=0){let c=this._copyMaterial;c.setTexture(`uMapTex`,n),c.setTexture(`uSrc0`,t[0]),c.setTexture(`uSrc1`,t[1]),c.setTexture(`uSrc2`,t[2]),c.setTexture(`uSrc3`,t[3]),c.setInt(`uDstWidth`,i),c.setInt(`uSrcWidth`,a),c.setInt(`uUseMap`,r),c.setInt(`uSrcBaseOffset`,o),c.setInt(`uDstBaseRow`,s),this._quad.material=c,e.renderList=[this._quad],e.render()}_createCopyMaterial(){let e=this._shaderLanguage===1,t=new d(td,this._scene,{vertexSource:e?J:q,fragmentSource:e?ld:nd},{attributes:[`position`],uniforms:[`uDstWidth`,`uSrcWidth`,`uUseMap`,`uSrcBaseOffset`,`uDstBaseRow`],samplers:[`uMapTex`,`uSrc0`,`uSrc1`,`uSrc2`,`uSrc3`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_renderShCopyPass(e,t,n,r,i=this._textureSize,a=this._textureSize,o=0,s=0){let c=this._shCopyMaterial;c.setTexture(`uMapTex`,n),c.setTexture(`uSrcSh`,t),c.setInt(`uDstWidth`,i),c.setInt(`uSrcWidth`,a),c.setInt(`uUseMap`,r),c.setInt(`uSrcBaseOffset`,o),c.setInt(`uDstBaseRow`,s),this._quad.material=c,e.renderList=[this._quad],e.render()}_createShCopyMaterial(){let e=this._shaderLanguage===1,t=new d(rd,this._scene,{vertexSource:e?J:q,fragmentSource:e?ad:id},{attributes:[`position`],uniforms:[`uDstWidth`,`uSrcWidth`,`uUseMap`,`uSrcBaseOffset`,`uDstBaseRow`],samplers:[`uMapTex`,`uSrcSh`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_renderRotCopyPass(e,t,n,r,i=this._textureSize,a=this._textureSize,o=0,s=0){let c=this._rotCopyMaterial;c.setTexture(`uMapTex`,n),c.setTexture(`uSrc0`,t[0]),c.setTexture(`uSrc1`,t[1]),c.setTexture(`uSrc2`,t[2]),c.setInt(`uDstWidth`,i),c.setInt(`uSrcWidth`,a),c.setInt(`uUseMap`,r),c.setInt(`uSrcBaseOffset`,o),c.setInt(`uDstBaseRow`,s),this._quad.material=c,e.renderList=[this._quad],e.render()}_createRotCopyMaterial(){let e=this._shaderLanguage===1,t=new d(od,this._scene,{vertexSource:e?J:q,fragmentSource:e?cd:sd},{attributes:[`position`],uniforms:[`uDstWidth`,`uSrcWidth`,`uUseMap`,`uSrcBaseOffset`,`uDstBaseRow`],samplers:[`uMapTex`,`uSrc0`,`uSrc1`,`uSrc2`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}async readCentersRangeAsync(e,t){if(this._disposed||t<=0||!this.supportsAsyncCentersReadback)return null;let n=this._textureSize,r=this._baseOffset+e,i=Math.floor(r/n),a=Math.ceil((r+t)/n)-i,o=(r-i*n)*4,s=o+t*4,c=this._mrt.textures[0],l=this._scene.getEngine();if(l.isWebGPU){let e=await c.readPixels(0,0,null,!0,!0,0,i,n,a);if(this._disposed||!e)return null;let t=e instanceof Float32Array?e:new Float32Array(e.buffer,e.byteOffset,e.byteLength/4);return t.length>=s?t.subarray(o,s):null}let u=l._gl,d=c.getInternalTexture()?._hardwareTexture?.underlyingResource;if(!d)return null;let f=new Float32Array(n*a*4);this._readFbo||=u.createFramebuffer();let p=l._currentFramebuffer;u.bindFramebuffer(u.FRAMEBUFFER,this._readFbo),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,d,0),u.readBuffer(u.COLOR_ATTACHMENT0);let m=l._readPixelsAsync(0,i,n,a,u.RGBA,u.FLOAT,f);return u.bindFramebuffer(u.FRAMEBUFFER,p),p||u.readBuffer(u.BACK),!m||(await m,this._disposed||f.length<s)?null:f.subarray(o,s)}dispose(){if(this._disposed=!0,this._readFbo&&=(this._scene.getEngine()._gl?.deleteFramebuffer(this._readFbo),null),this._quad.dispose(),this._material.dispose(!0,!1),this._shMaterial?.dispose(!0,!1),this._rotMaterial?.dispose(!0,!1),this._copyMaterial?.dispose(!0,!1),this._shCopyMaterial?.dispose(!0,!1),this._rotCopyMaterial?.dispose(!0,!1),this._relayoutMapTexture?.dispose(),this._backupMrt?.dispose(),this._backupMrt=null,this._backupShMrts){for(let e of this._backupShMrts)e.dispose();this._backupShMrts=null}if(this._backupRotMrt?.dispose(),this._backupRotMrt=null,this._ownsMrt&&this._mrt.dispose(),this._ownsShMrts)for(let e of this._shMrts)e.dispose();this._shMrts=[],this._ownsRotMrt&&this._rotMrt?.dispose(),this._rotMrt=null}_createQuad(){let e=new k(`gsWorkBufferQuad`,this._scene),t=new N;return t.positions=[-1,-1,0,3,-1,0,-1,3,0],t.indices=[0,1,2],t.applyToMesh(e),this._scene.removeMesh(e),e}_createMaterial(){let e=this._shaderLanguage===1,t=new d(`gsSogDecode`,this._scene,{vertexSource:e?J:q,fragmentSource:e?ou:au},{attributes:[`position`],uniforms:[`sogMeansMin`,`sogMeansMax`,`sogScalesMin`,`sogScalesMax`,`sogSh0Min`,`sogSh0Max`,`uVersion`,`uOffset`,`uSourceOffset`,`uCount`,`uDestWidth`,`uSrcWidth`],samplers:[`sogMeansLTex`,`sogMeansUTex`,`sogScalesTex`,`sogQuatsTex`,`sogSh0Tex`,`sogCodebookTex`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_applyPack(e,t,n){let r=this._material,i=e.meansTextureL.getSize().width;r.setTexture(`sogMeansLTex`,e.meansTextureL),r.setTexture(`sogMeansUTex`,e.meansTextureU),r.setTexture(`sogScalesTex`,e.scalesTexture),r.setTexture(`sogQuatsTex`,e.quatsTexture),r.setTexture(`sogSh0Tex`,e.sh0Texture),r.setTexture(`sogCodebookTex`,e.codebookTexture??e.sh0Texture),r.setVector3(`sogMeansMin`,new P(e.meansMin[0],e.meansMin[1],e.meansMin[2])),r.setVector3(`sogMeansMax`,new P(e.meansMax[0],e.meansMax[1],e.meansMax[2]));let a=e.scalesMin??[0,0,0],o=e.scalesMax??[0,0,0];r.setVector3(`sogScalesMin`,new P(a[0],a[1],a[2])),r.setVector3(`sogScalesMax`,new P(o[0],o[1],o[2]));let s=e.sh0Min??[0,0,0,0],c=e.sh0Max??[0,0,0,0];r.setVector4(`sogSh0Min`,new m(s[0],s[1],s[2],s[3])),r.setVector4(`sogSh0Max`,new m(c[0],c[1],c[2],c[3])),r.setInt(`uVersion`,e.version),r.setInt(`uSourceOffset`,t),r.setInt(`uCount`,n),r.setInt(`uDestWidth`,this._textureSize),r.setInt(`uSrcWidth`,i)}_createShMaterial(){let e=this._shaderLanguage===1,t=new d(uu,this._scene,{vertexSource:e?J:q,fragmentSource:e?ed:du},{attributes:[`position`],uniforms:[`sogShnMin`,`sogShnMax`,`uVersion`,`uOffset`,`uSourceOffset`,`uCount`,`uDestWidth`,`uSrcWidth`,`uCoeffs`,`uShTextureIndex`],samplers:[`sogShLabelsTex`,`sogShCentroidsTex`,`sogCodebookTex`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_applyShPack(e,t,n){let r=this._shMaterial,i=!!e.shLabelsTexture&&!!e.shCentroidsTexture,a=e.shLabelsTexture??e.sh0Texture,o=e.shCentroidsTexture??e.sh0Texture;r.setTexture(`sogShLabelsTex`,a),r.setTexture(`sogShCentroidsTex`,o),r.setTexture(`sogCodebookTex`,e.codebookTexture??a),r.setFloat(`sogShnMin`,e.shnMin??0),r.setFloat(`sogShnMax`,e.shnMax??0),r.setInt(`uVersion`,e.version),r.setInt(`uSourceOffset`,t),r.setInt(`uCount`,n),r.setInt(`uDestWidth`,this._textureSize),r.setInt(`uSrcWidth`,a.getSize().width),r.setInt(`uCoeffs`,i?e.shCoeffCount:0)}_createRotMaterial(){let e=this._shaderLanguage===1,t=new d(su,this._scene,{vertexSource:e?J:q,fragmentSource:e?lu:cu},{attributes:[`position`],uniforms:[`sogScalesMin`,`sogScalesMax`,`uVersion`,`uOffset`,`uSourceOffset`,`uCount`,`uDestWidth`,`uSrcWidth`],samplers:[`sogScalesTex`,`sogQuatsTex`,`sogCodebookTex`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_applyRotPack(e,t,n){let r=this._rotMaterial,i=e.scalesTexture.getSize().width;r.setTexture(`sogScalesTex`,e.scalesTexture),r.setTexture(`sogQuatsTex`,e.quatsTexture),r.setTexture(`sogCodebookTex`,e.codebookTexture??e.scalesTexture);let a=e.scalesMin??[0,0,0],o=e.scalesMax??[0,0,0];r.setVector3(`sogScalesMin`,new P(a[0],a[1],a[2])),r.setVector3(`sogScalesMax`,new P(o[0],o[1],o[2])),r.setInt(`uVersion`,e.version),r.setInt(`uSourceOffset`,t),r.setInt(`uCount`,n),r.setInt(`uDestWidth`,this._textureSize),r.setInt(`uSrcWidth`,i)}},nf=class{constructor(e){this._activeCount=0,this._queue=[],this._pending=new Map,this._groups=new Map,this._disposed=!1,this.maxConcurrent=Math.max(1,e?.maxConcurrent??2),this.maxRetries=Math.max(0,e?.maxRetries??2)}get isIdle(){return this._pending.size===0}async loadFileAsync(e,t){if(this._disposed)throw Error(`GaussianSplattingDownloadManager has been disposed.`);let n=this._pending.get(e),r=!n;n||(n={url:e,consumers:new Set,settled:!1,cancelled:!1,started:!1,slotReleased:!1},this._pending.set(e,n),this._queue.push(n));let i={task:n,groupId:t};if(i.promise=new Promise((e,t)=>{i.resolve=e,i.reject=t}),n.consumers.add(i),t!==void 0){let e=this._groups.get(t);e||(e=new Set,this._groups.set(t,e)),e.add(i)}return r&&this._pump(),await i.promise}cancel(e){let t=this._pending.get(e);t&&this._abort(t,Error(`GaussianSplattingDownloadManager: download cancelled (${e}).`))}cancelGroup(e){let t=this._groups.get(e);if(t)for(let e of Array.from(t))this._cancelConsumer(e,Error(`GaussianSplattingDownloadManager: download cancelled (${e.task.url}).`))}dispose(){if(!this._disposed){this._disposed=!0,this._queue.length=0;for(let e of Array.from(this._pending.values()))this._abort(e,Error(`GaussianSplattingDownloadManager has been disposed.`))}}_abort(e,t){if(e.settled)return;e.cancelled=!0;let n=this._queue.indexOf(e);n!==-1&&this._queue.splice(n,1),e.request?.abort(),e.cancelAttempt?.(t),this._settle(e,e=>e.reject(t)),e.started&&this._releaseSlot(e)}_cancelConsumer(e,t){let n=e.task;n.consumers.has(e)&&(this._removeConsumer(e),e.reject(t),n.consumers.size===0&&this._abort(n,t))}_removeConsumer(e){if(e.task.consumers.delete(e),e.groupId!==void 0){let t=this._groups.get(e.groupId);t?.delete(e),t?.size===0&&this._groups.delete(e.groupId)}}_settle(e,t){if(!e.settled){e.settled=!0,this._pending.get(e.url)===e&&this._pending.delete(e.url);for(let n of e.consumers)this._removeConsumer(n),t(n)}}_releaseSlot(e){e.slotReleased||(e.slotReleased=!0,this._activeCount--,this._pump())}_pump(){for(;!this._disposed&&this._activeCount<this.maxConcurrent&&this._queue.length>0;){let e=this._queue.shift();e.settled||(e.started=!0,this._activeCount++,this._runTaskAsync(e).finally(()=>{this._releaseSlot(e)}))}}async _runTaskAsync(e){let t;for(let n=0;n<=this.maxRetries;n++){if(this._disposed||e.cancelled)return;try{let t=await this._downloadAttemptAsync(e);this._settle(e,e=>e.resolve(t));return}catch(n){if(e.cancelAttempt=void 0,this._disposed||e.cancelled)return;t=n}}this._settle(e,e=>e.reject(t))}async _downloadAttemptAsync(e){return await new Promise((t,n)=>{e.cancelAttempt=n,e.request=j.LoadFile(e.url,e=>t(e),void 0,void 0,!0,(t,r)=>n(r instanceof Error?r:Error(`GaussianSplattingDownloadManager: failed to load ${e.url}.`)))})}},rf=class{constructor(){this._offset=0,this._size=0,this._free=!0,this._prev=null,this._next=null,this._prevFree=null,this._nextFree=null,this._bucket=-1}get offset(){return this._offset}get size(){return this._size}},af=class{constructor(e=0,t=1.1){if(this._headAll=null,this._tailAll=null,this._freeBucketHeads=[],this._pool=[],this._capacity=0,this._usedSize=0,this._freeSize=0,this._freeRegionCount=0,this._growMultiplier=t,e>0){this._capacity=e,this._freeSize=e;let t=this._obtain(0,e,!0);this._headAll=t,this._tailAll=t,this._addToBucket(t)}}get capacity(){return this._capacity}get usedSize(){return this._usedSize}get freeSize(){return this._freeSize}get fragmentation(){return this._freeSize>0?1-1/this._freeRegionCount:0}allocate(e){if(e<=0)return null;let t=this._findFreeBlock(e);if(!t)return null;if(this._usedSize+=e,this._freeSize-=e,t._size===e)return t._free=!1,this._removeFromBucket(t),t;let n=this._obtain(t._offset,e,!1);return t._offset+=e,t._size-=e,this._rebucket(t),this._insertAfterInMainList(n,t._prev),n}free(e){if(!e||e._free)return;e._free=!0,this._usedSize-=e._size,this._freeSize+=e._size;let t=e._prev,n=e._next,r=t&&t._free,i=n&&n._free;r&&i?(t._size+=e._size+n._size,this._removeFromMainList(e),this._removeFromMainList(n),this._removeFromBucket(n),this._release(e),this._release(n),this._rebucket(t)):r?(t._size+=e._size,this._removeFromMainList(e),this._release(e),this._rebucket(t)):(i&&(e._size+=n._size,this._removeFromMainList(n),this._removeFromBucket(n),this._release(n)),this._addToBucket(e))}grow(e){if(e<=this._capacity)return;let t=e-this._capacity;if(this._capacity=e,this._freeSize+=t,this._tailAll&&this._tailAll._free)this._tailAll._size+=t,this._rebucket(this._tailAll);else{let e=this._obtain(this._capacity-t,t,!0);this._insertAfterInMainList(e,this._tailAll),this._addToBucket(e)}}defrag(e=0,t=new Set){return t.clear(),this._freeRegionCount===0||(e===0?this._defragFull(t):this._defragIncremental(e,t)),t}updateAllocation(e,t){for(let t=0;t<e.length;t++)this.free(e[t]);for(let e=0;e<t.length;e++){let n=t[e],r=this.allocate(n);if(r)t[e]=r;else{let r=n;for(let n=e+1;n<t.length;n++)r+=t[n];let i=this._usedSize+r,a=Math.ceil(i*this._growMultiplier);a>this._capacity&&this.grow(a),this.defrag(0);for(let n=e;n<t.length;n++)t[n]=this.allocate(t[n]);return!0}}return!1}_bucketFor(e){return 31-Math.clz32(e)}_addToBucket(e){let t=this._bucketFor(e._size);for(e._bucket=t;t>=this._freeBucketHeads.length;)this._freeBucketHeads.push(null);e._prevFree=null,e._nextFree=this._freeBucketHeads[t],this._freeBucketHeads[t]&&(this._freeBucketHeads[t]._prevFree=e),this._freeBucketHeads[t]=e,this._freeRegionCount++}_removeFromBucket(e){let t=e._bucket;e._prevFree?e._prevFree._nextFree=e._nextFree:this._freeBucketHeads[t]=e._nextFree,e._nextFree&&(e._nextFree._prevFree=e._prevFree),e._prevFree=null,e._nextFree=null,e._bucket=-1,this._freeRegionCount--}_rebucket(e){this._bucketFor(e._size)!==e._bucket&&(this._removeFromBucket(e),this._addToBucket(e))}_obtain(e,t,n){let r=this._pool.length>0?this._pool.pop():new rf;return r._offset=e,r._size=t,r._free=n,r._prev=null,r._next=null,r._prevFree=null,r._nextFree=null,r._bucket=-1,r}_release(e){e._prev=null,e._next=null,e._prevFree=null,e._nextFree=null,e._bucket=-1,this._pool.push(e)}_insertAfterInMainList(e,t){t===null?(e._prev=null,e._next=this._headAll,this._headAll&&(this._headAll._prev=e),this._headAll=e,this._tailAll||=e):(e._prev=t,e._next=t._next,t._next&&(t._next._prev=e),t._next=e,this._tailAll===t&&(this._tailAll=e))}_removeFromMainList(e){e._prev?e._prev._next=e._next:this._headAll=e._next,e._next?e._next._prev=e._prev:this._tailAll=e._prev,e._prev=null,e._next=null}_findFreeBlock(e){let t=this._bucketFor(e),n=this._freeBucketHeads.length;if(t<n){let n=null,r=this._freeBucketHeads[t];for(;r&&!(r._size>=e&&(!n||r._size<n._size)&&(n=r,r._size===e));)r=r._nextFree;if(n)return n}for(let e=t+1;e<n;e++)if(this._freeBucketHeads[e])return this._freeBucketHeads[e];return null}_defragFull(e){for(let e=0;e<this._freeBucketHeads.length;e++){let t=this._freeBucketHeads[e];for(;t;){let e=t._nextFree;this._removeFromMainList(t),t._prevFree=null,t._nextFree=null,t._bucket=-1,this._pool.push(t),t=e}this._freeBucketHeads[e]=null}this._freeRegionCount=0;let t=0,n=this._headAll;for(;n;)n._offset!==t&&(n._offset=t,e.add(n)),t+=n._size,n=n._next;let r=this._capacity-t;if(r>0){let e=this._obtain(t,r,!0);this._insertAfterInMainList(e,this._tailAll),this._addToBucket(e)}}_defragIncremental(e,t){let n=Math.ceil(e/2),r=e-n;for(let e=0;e<n;e++){let e=this._tailAll;for(;e&&e._free;)e=e._prev;if(!e)break;let n=this._findFreeBlock(e._size);if(!n||n._offset>=e._offset)break;this._moveBlock(e,n),t.add(e)}let i=this._headAll;for(let e=0;e<r&&i;){let n=i._next;if(i._free&&n&&!n._free){let r=i;n._offset=r._offset,r._offset=n._offset+n._size;let a=r._prev,o=n._next;if(n._prev=a,n._next=r,r._prev=n,r._next=o,a?a._next=n:this._headAll=n,o?o._prev=r:this._tailAll=r,r._next&&r._next._free){let e=r._next;r._size+=e._size,this._removeFromMainList(e),this._removeFromBucket(e),this._release(e),this._rebucket(r)}t.add(n),e++,i=r._next}else i=n}}_moveBlock(e,t){let n=e._size,r=t._offset,i=e._prev;this._removeFromMainList(e);let a=this._obtain(e._offset,n,!0);if(this._insertAfterInMainList(a,i),this._addToBucket(a),a._next&&a._next._free){let e=a._next;a._size+=e._size,this._removeFromMainList(e),this._removeFromBucket(e),this._release(e),this._rebucket(a)}if(a._prev&&a._prev._free){let e=a._prev;e._size+=a._size,this._removeFromMainList(a),this._removeFromBucket(a),this._release(a),this._rebucket(e)}if(e._offset=r,t._size===n){let n=t._prev;this._removeFromMainList(t),this._removeFromBucket(t),this._release(t),this._insertAfterInMainList(e,n)}else t._offset+=n,t._size-=n,this._rebucket(t),this._insertAfterInMainList(e,t._prev)}},of=class{constructor(e,t,n){this._blocks=new Map,this._cooldown=new Map,this._pinned=new Set,this._allocator=new af(e),this._cooldownFrames=Math.max(0,t),this._onEvict=n}get capacity(){return this._allocator.capacity}get residentCount(){return this._blocks.size}get freeSize(){return this._allocator.freeSize}has(e){return this._blocks.has(e)}offset(e){return this._blocks.get(e)?.offset}allocate(e,t){let n=this._blocks.get(e);if(n)return n.offset;let r=this._allocator.allocate(t);return!r&&(this._evictAllCooled(),!(r=this._allocator.allocate(t)))?null:(this._blocks.set(e,r),r.offset)}pin(e,t){let n=this.allocate(e,t);return n!==null&&this._pinned.add(e),n}free(e){if(this._pinned.has(e))return;let t=this._blocks.get(e);t&&(this._allocator.free(t),this._blocks.delete(e),this._cooldown.delete(e))}compact(){let e=new Map;for(let[t,n]of Array.from(this._blocks))e.set(t,n.offset);this._allocator.defrag(0);let t=[];for(let[n,r]of Array.from(this._blocks)){let i=e.get(n);i!==r.offset&&t.push({file:n,oldOffset:i,newOffset:r.offset,count:r.size})}return t}getResidentBlocks(){let e=[];for(let[t,n]of Array.from(this._blocks))e.push({file:t,offset:n.offset,count:n.size});return e}scheduleEviction(e){!this._pinned.has(e)&&this._blocks.has(e)&&this._cooldown.set(e,this._cooldownFrames)}cancelEviction(e){this._cooldown.delete(e)}tick(){if(this._cooldown.size===0)return[];let e=[];for(let[t,n]of Array.from(this._cooldown))n<=1?e.push(t):this._cooldown.set(t,n-1);for(let t of e)this._evict(t);return e}dispose(){this._blocks.clear(),this._cooldown.clear(),this._pinned.clear()}_evictAllCooled(){let e=Array.from(this._cooldown.keys());for(let t of e)this._evict(t)}_evict(e){let t=this._blocks.get(e);t&&(this._allocator.free(t),this._blocks.delete(e)),this._cooldown.delete(e),this._onEvict(e)}},sf=`gaussianSplattingDepthPixelShader`;b.ShadersStoreWGSL[sf]||(b.ShadersStoreWGSL[sf]=`#include<gaussianSplattingFragmentDeclaration>
varying vPosition: vec2f;varying vColor: vec4f;
#ifdef DEPTH_RENDER
varying vDepthMetric: f32;
#endif
fn checkDiscard(inPosition: vec2f,inColor: vec4f)->vec4f {var A : f32=-dot(inPosition,inPosition);var alpha : f32=min(1.0,exp(A)*inColor.a);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
if (A<-4.) {discard;}
#else
if (A<-inColor.a) {discard;}
#endif
#ifdef DEPTH_RENDER
var opacity : f32=1.0;
#ifdef ALPHA_BLENDED_DEPTH
opacity=alpha;
#endif
return vec4f(fragmentInputs.vDepthMetric,0.0,0.0,opacity);
#else
return vec4f(inColor.rgb,alpha);
#endif
}
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=checkDiscard(fragmentInputs.vPosition,fragmentInputs.vColor);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
var alpha : f32=fragmentOutputs.color.a;
#endif
}
`);var cf=[tn,ut,ar];for(let e of cf)b.IncludesShadersStoreWGSL[e.name]||(b.IncludesShadersStoreWGSL[e.name]=e.shader);var lf=`gaussianSplattingDepthVertexShader`;b.ShadersStoreWGSL[lf]||(b.ShadersStoreWGSL[lf]=`#include<sceneUboDeclaration>
#include<meshUboDeclaration>
attribute splatIndex0: vec4f;attribute splatIndex1: vec4f;attribute splatIndex2: vec4f;attribute splatIndex3: vec4f;attribute position: vec3f;uniform invViewport: vec2f;uniform dataTextureSize: vec2f;uniform focal: vec2f;uniform kernelSize: f32;uniform minPixelSize: f32;uniform alpha: f32;var covariancesATexture: texture_2d<f32>;var covariancesBTexture: texture_2d<f32>;var centersTexture: texture_2d<f32>;var colorsTexture: texture_2d<f32>;
#if IS_COMPOUND
uniform partWorld: array<mat4x4<f32>,MAX_PART_COUNT>;uniform partVisibility: array<f32,MAX_PART_COUNT>;var partIndicesTexture: texture_2d<f32>;
#endif
varying vPosition: vec2f;varying vColor: vec4f;
#ifdef DEPTH_RENDER
uniform depthValues: vec2f;varying vDepthMetric: f32;
#endif
#include<gaussianSplatting>
@vertex
fn main(input : VertexInputs)->FragmentInputs {let splatIndex: f32=getSplatIndex(i32(vertexInputs.position.z+0.5),vertexInputs.splatIndex0,vertexInputs.splatIndex1,vertexInputs.splatIndex2,vertexInputs.splatIndex3);var splat: Splat=readSplat(splatIndex,uniforms.dataTextureSize);var covA: vec3f=splat.covA.xyz;var covB: vec3f=vec3f(splat.covA.w,splat.covB.xy);
#if IS_COMPOUND
let splatWorld: mat4x4f=getPartWorld(splat.partIndex);
#else
let splatWorld: mat4x4f=mesh.world;
#endif
let worldPos: vec4f=splatWorld*vec4f(splat.center.xyz,1.0);vertexOutputs.vPosition=vertexInputs.position.xy;vertexOutputs.vColor=splat.color;vertexOutputs.vColor.w*=uniforms.alpha;
#if IS_COMPOUND
vertexOutputs.vColor.w*=uniforms.partVisibility[splat.partIndex];
#endif
vertexOutputs.position=gaussianSplatting(vertexInputs.position.xy,worldPos.xyz,vec2f(1.0,1.0),covA,covB,splatWorld,scene.view,scene.projection,uniforms.focal,uniforms.invViewport,uniforms.kernelSize,uniforms.minPixelSize);
#ifdef DEPTH_RENDER
#ifdef USE_REVERSE_DEPTHBUFFER
vertexOutputs.vDepthMetric=((-vertexOutputs.position.z+uniforms.depthValues.x)/(uniforms.depthValues.y));
#else
vertexOutputs.vDepthMetric=((vertexOutputs.position.z+uniforms.depthValues.x)/(uniforms.depthValues.y));
#endif
#endif
}`);var uf=[st,it,cr,dr];for(let e of uf)b.IncludesShadersStoreWGSL[e.name]||(b.IncludesShadersStoreWGSL[e.name]=e.shader);n();var df=.1,Y=new WeakMap,X=new WeakMap,ep=null,tp=Math.tan(22.5*Math.PI/180),np=-2,Z=-1,rp=32,ip=52,Q=4,ap=5,op=32,sp=512,cp=256,lp=new o,up=new P,dp=new P,em=new P,tm=new P(0,0,1),nm=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],rm=nm.length*2,im=[new c(1,.2,.2,1),new c(1,.6,.1,1),new c(1,1,.2,1),new c(.3,1,.3,1),new c(.2,1,1,1),new c(.4,.5,1,1),new c(.9,.4,1,1),new c(1,1,1,1)],$=class e extends R{static IsLODMetadata(e){return typeof e!=`object`||!e?!1:typeof e.lodLevels==`number`&&Array.isArray(e.filenames)&&typeof e.tree==`object`&&e.tree!==null}constructor(t,n,r,a,s={}){let c=e._NormalizeResidentLimit(s.maxResidentSplats??0,`maxResidentSplats`,!0),l=e._NormalizeResidentLimit(s.memoryBudgetMb??0,`memoryBudgetMb`,!1);if(s.rangePack&&!s.rangeResidency)throw Error(`GaussianSplattingStream: rangePack requires rangeResidency.`);super(t,null,a,!1),this._leafNodes=[],this._lod0SplatCount=Object.freeze({status:`pending`}),this._lodBaseDistance=5,this._lodMultiplier=3,this._lodBehindPenalty=1,this._lodRangeMin=0,this._maxDecodesPerFrame=1,this._lodCooldownFrames=10,this._lodUpdateInterval=4,this._lodUpdateDistance=.5,this._maxDetailLod=0,this._lodPixelThreshold=1,this._hostBudgetAllocation=null,this._frustumCulling=!0,this._frustumPlanes=[new O(0,0,0,0),new O(0,0,0,0),new O(0,0,0,0),new O(0,0,0,0),new O(0,0,0,0),new O(0,0,0,0)],this._cullCameraViewProj=new o,this._cullViewProj=new o,this._frustumScratch=[],this._workBuffer=null,this._streamShDegree=0,this._shTextureCount=0,this._needsRotationScale=!1,this._useGpuPositionReadback=!1,this._readbackCandidate=!1,this._readbackProbed=!1,this._residency=null,this._fileCounts=new Map,this._fileMeta=new Map,this._residencyPages=new Map,this._splitPacks=new Map,this._nextPageId=0,this._rangeSourcePack=null,this._activeRangeSource=null,this._rangeSourcePackLoads=0,this._rangeSourcePackReuses=0,this._rangeSplitPackLoads=0,this._baseFileIds=new Set,this._decodedFiles=new Set,this._loadingFiles=new Set,this._decodeQueue=[],this._fileRefs=new Map,this._cancelledDecodes=new Set,this._evictionEnabled=!1,this._residentBudget=0,this._minimumResidentSplats=0,this._maxResidentSplats=0,this._memoryBudgetMb=0,this._evictionCooldownFrames=100,this._decodeGate=Promise.resolve(),this._relayoutOldOffsets=new Map,this._relayoutSrcIndex=null,this._environmentRange=null,this._environmentFiles=null,this._antialiasingMaterial=null,this._antialiasedFiles=new Set,this._activeFileIds=new Set,this._materialObserver=null,this._materialObserverTarget=null,this._partCountObserver=null,this._staticPartState=0,this._partCountUnsub=null,this._lodObserver=null,this._baseLayerReady=!1,this._metadataReady=!1,this._framesSinceLodUpdate=0,this._lastLodCamPositions=[],this._lastLodSignature=``,this._forceLodUpdate=!1,this._boundsMin=new P(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),this._boundsMax=new P(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),this._debugDisplay=!1,this._debugLodSource=`optimal`,this._debugMesh=null,this._debugObserver=null,this._debugColorData=null,this._debugSignature=0,this._disposed=!1,this._hostCompound=null,this._host=null,this._positionBase=0,this._unsubBeforeRebuild=null,this._unsubAfterRebuild=null,this._hostUnsubRemove=null,this._hostUnsubDispose=null,this._partReleasedByHost=!1,this._positionSnapshot=null,this._partReadyPromise=null,this._partReadyResolve=null,this._partReadyReject=null,this._partReadySettled=!1,this._metadata=s.rangeResidency?e._CloneLodMetadata(n):n,this._nextPageId=n.filenames.length,this._rootUrl=r,this._streamOptions=s,this._hostCompound=s.hostCompound??null,this._decodeSh=s.decodeSh??!0,this._needsRotationScale=s.needsRotationScale??!1;let u=Math.max(0,n.lodLevels-1);if(this._lodRangeMax=u,s.lodBaseDistance!==void 0&&(this._lodBaseDistance=Math.max(.1,s.lodBaseDistance)),s.lodMultiplier!==void 0&&(this._lodMultiplier=Math.max(1.2,s.lodMultiplier)),s.lodBehindPenalty!==void 0&&(this._lodBehindPenalty=Math.max(1,s.lodBehindPenalty)),s.lodRangeMin!==void 0&&(this._lodRangeMin=Math.max(0,Math.min(s.lodRangeMin,u))),s.lodRangeMax!==void 0&&(this._lodRangeMax=Math.max(this._lodRangeMin,Math.min(s.lodRangeMax,u))),s.maxDecodesPerFrame!==void 0&&(this._maxDecodesPerFrame=Math.max(1,s.maxDecodesPerFrame)),s.lodCooldownFrames!==void 0&&(this._lodCooldownFrames=Math.max(0,s.lodCooldownFrames)),s.lodUpdateInterval!==void 0&&(this._lodUpdateInterval=Math.max(1,s.lodUpdateInterval)),s.lodUpdateDistance!==void 0&&(this._lodUpdateDistance=Math.max(0,s.lodUpdateDistance)),s.maxDetailLod!==void 0&&(this._maxDetailLod=Math.max(0,Math.floor(s.maxDetailLod))),this._splatBudget=this._resolveSplatBudget(s.splatBudget),s.frustumCulling!==void 0&&(this._frustumCulling=s.frustumCulling),s.debugLodSource&&(this._debugLodSource=s.debugLodSource),s.evictionCooldownFrames!==void 0&&(this._evictionCooldownFrames=Math.max(0,Math.floor(s.evictionCooldownFrames))),this._maxResidentSplats=c,this._memoryBudgetMb=l,this._downloadManager=new nf({maxConcurrent:s.maxConcurrentDownloads,maxRetries:s.maxDownloadRetries}),!this._hostCompound)this.scaling.y*=-1,this.rotation.x=-Math.PI/2;else{this.setEnabled(!1),this.isPickable=!1,this.doNotSerialize=!0,this._partReadyPromise=new Promise((e,t)=>{this._partReadyResolve=e,this._partReadyReject=t}),this._partReadyPromise.catch(()=>{});let e=this._hostCompound.onDisposeObservable.add(()=>{this._disposed||(this._partReleasedByHost=!0,this.dispose())});this._hostUnsubDispose=()=>this._hostCompound.onDisposeObservable.remove(e)}this._collectLodEntries(this._metadata.tree),s.debugDisplay&&(this.debugDisplay=!0),this._streamAllAsync().then(()=>{let e=this._partReadySettled;this._rejectPartReady(`GaussianSplattingStream: stream produced no splats.`),!e&&this._hostCompound&&!this._disposed&&this._disposeAndReclaim()},e=>{this._lod0SplatCount=Object.freeze({status:`unavailable`}),i.Error(`GaussianSplattingStream: streaming failed: `+(e?.message??e)),this._rejectPartReady(`GaussianSplattingStream: streaming failed: `+(e?.message??e)),this._disposed||this._disposeAndReclaim()})}getClassName(){return`GaussianSplattingStream`}isReady(e=!1){return this._hostCompound?!0:super.isReady(e)}get streamingPartProxy(){return this._host?.proxy??null}async whenPartReadyAsync(){await(this._partReadyPromise??Promise.resolve())}_resolvePartReady(){this._partReadySettled||(this._partReadySettled=!0,this._partReadyResolve?.())}_rejectPartReady(e){this._partReadySettled||(this._partReadySettled=!0,this._partReadyReject?.(Error(e)))}async whenSettledAsync(e=3){if(this._disposed)return;this._forceLodUpdate=!0;let t=Math.max(1,e),n=this._scene,r=0,i=()=>this._isLoadingIdle()&&this._sinkIsDepthSortSettled?++r>=t:(r=0,!1);if(n.getEngine().activeRenderLoops.length>0){await new Promise(e=>{let t=null;t=n.onAfterRenderObservable.add(()=>{(this._disposed||i())&&(t&&=(n.onAfterRenderObservable.remove(t),null),e())})});return}let a=n.getEngine(),o=globalThis.requestAnimationFrame;for(;!this._disposed;){if(a.beginFrame(),n.render(),a.endFrame(),i())return;await new Promise(e=>{typeof o==`function`?o(()=>e()):setTimeout(e,16)})}}_isLoadingIdle(){return this._baseLayerReady&&this._metadataReady&&this._decodeQueue.length===0&&this._loadingFiles.size===0&&this._downloadManager.isIdle}get maxDetailLod(){return this._maxDetailLod}set maxDetailLod(e){let t=Math.max(0,Math.floor(e));this._maxDetailLod!==t&&(this._maxDetailLod=t,this._forceLodUpdate=!0)}get splatBudget(){return this._splatBudget}set splatBudget(e){let t=e>0?Math.floor(e):0;t!==this._splatBudget&&(this._splatBudget=t,this._forceLodUpdate=!0)}get effectiveSplatBudget(){return this._effectiveSplatBudget()}get residentSplatBudget(){return this._residentBudget}get minimumResidentSplats(){return this._minimumResidentSplats}get lod0SplatCount(){return this._lod0SplatCount}getSourceRange(e){return this._residencyPages.get(e)??null}isSplitPage(e){return this._splitPacks.has(e)}cancelRangeLoads(e,t=[]){let n=new Set;for(let t of e){let e=this._residencyPages.get(t);e&&this._loadingFiles.has(t)&&(this._cancelledDecodes.add(t),this._splitPacks.has(t)?this._downloadManager.cancelGroup(t):n.add(e.file))}if(n.size!==0){for(let e of t)n.delete(e);for(let e of this._loadingFiles){if(this._cancelledDecodes.has(e)||this._splitPacks.has(e))continue;let t=this._residencyPages.get(e);t&&n.delete(t.file)}for(let e of n)this._downloadManager.cancelGroup(e)}}get rangeResidencyStats(){return{enabled:this._streamOptions.rangeResidency===!0,pages:this._residencyPages.size,sourcePackLoads:this._rangeSourcePackLoads,sourcePackReuses:this._rangeSourcePackReuses,splitPackLoads:this._rangeSplitPackLoads,cachedSourceSplats:this._rangeSourcePack?.pack.splatCount??0}}_resolveSplatBudget(e){return e===void 0?0:e===`auto`?this._computeDefaultSplatBudget():e>0?Math.floor(e):0}_computeDefaultSplatBudget(){return this._scene.getEngine().hostInformation?.isMobile?typeof navigator<`u`&&navigator.userAgent&&/iPad|iPhone|iPod/.test(navigator.userAgent)?15e5:1e6:25e5}_effectiveSplatBudget(){if(this._hostBudgetAllocation!==null){let e=Math.max(1,this._hostBudgetAllocation);return this._residentBudget>0?Math.min(e,this._residentBudget):e}return this._splatBudget<=0?0:this._residentBudget>0?Math.min(this._splatBudget,this._residentBudget):this._splatBudget}_splatBudgetEnabled(){return this._effectiveSplatBudget()>0}getBudgetDemand(){if(!this._baseLayerReady)return 0;let e=this._environmentSplatCount();for(let t of this._leafNodes){let n=t.optimalLod??t.baseLod;e+=this._countAtLevel(t,this._cappedLevelForNode(t,n))}return e}setBudgetAllocation(e){if(e===null){this._hostBudgetAllocation!==null&&(this._hostBudgetAllocation=null,this._forceLodUpdate=!0);return}let t=this._hostBudgetAllocation;this._hostBudgetAllocation=e,(t===null||e!==t)&&(this._forceLodUpdate=!0)}get maxLodLevel(){return Math.max(0,this._metadata.lodLevels-1)}get frustumCulling(){return this._frustumCulling}set frustumCulling(e){this._frustumCulling!==e&&(this._frustumCulling=e,this._forceLodUpdate=!0)}get debugDisplay(){return this._debugDisplay}set debugDisplay(e){this._debugDisplay!==e&&(this._debugDisplay=e,e?this._refreshDebugDisplay():this._clearDebugDisplay())}get debugLodSource(){return this._debugLodSource}set debugLodSource(e){this._debugLodSource!==e&&(this._debugLodSource=e,this._debugDisplay&&this._refreshDebugDisplay())}dispose(e){this._disposed||(this._disposed=!0,this._releaseAntialiasing(),this._rejectPartReady(`GaussianSplattingStream: disposed before the part was ready.`),this._unsubBeforeRebuild?.(),this._unsubAfterRebuild?.(),this._unsubBeforeRebuild=null,this._unsubAfterRebuild=null,this._hostUnsubRemove?.(),this._hostUnsubDispose?.(),this._hostUnsubRemove=null,this._hostUnsubDispose=null,this._hostCompound&&!this._hostCompound.isDisposed()&&this._hostCompound.unregisterLodBudgetParticipant(this),this._host&&this._hostCompound&&!this._partReleasedByHost&&!this._hostCompound.isDisposed()&&this._hostCompound.removePart(this._host.partIndex),this._host=null,this._lodObserver&&=(this._scene.onBeforeRenderObservable.remove(this._lodObserver),null),this._clearDebugDisplay(),this._downloadManager.dispose(),this._disposeRangeSourcePack(),this._splitPacks.clear(),this._residencyPages.clear(),this._residency?.dispose(),this._residency=null,this._workBuffer?.dispose(),this._workBuffer=null,super.dispose(e))}_updateAntialiasing(){if(this._disposed)return;let t=this._hostCompound??this;if(!this._materialObserver&&t.onMaterialChangedObservable&&(this._materialObserverTarget=t,this._materialObserver=t.onMaterialChangedObservable.add(()=>{this._releaseAntialiasingVote(),this._updateAntialiasing()})),this._hostCompound&&!this._partCountObserver&&this._hostCompound.onPartCountChangedObservable){let e=this._hostCompound,t=e.onPartCountChangedObservable.add(()=>this._updateAntialiasing());this._partCountObserver=t,this._partCountUnsub=()=>e.onPartCountChangedObservable.remove(t)}this._staticPartState=this._scanVisibleStaticParts();let n=!!(this._staticPartState&4),r=!!(this._staticPartState&1),i=!!(this._staticPartState&2);for(let e of this._activeFileIds){if(n)break;this._antialiasedFiles.has(e)?i=!0:r=!0}let a=t.material;if(!a||!(`kernelSize`in a)||!(`compensation`in a)||!i&&!r){this._releaseAntialiasingVote();return}this._antialiasingMaterial&&this._antialiasingMaterial!==a&&this._releaseAntialiasingVote();let o=Y.get(a);o||(o={votes:new Map,kernel:null,kernelSet:0,compensation:null,compensationSet:!1},Y.set(a,o)),o.votes.set(this,{antialiased:i,plain:r,mixedAsAntialiased:this._streamOptions.mixedAntialiasing===`antialiased`}),this._antialiasingMaterial=a,e._EvaluateAntialiasing(a,o)}_reserveHostedPart(e,t){let n=this._hostCompound;ep=n;try{return n.reserveStreamingPart(e,t,this.name+`_part`,this._shTextureCount,this._streamShDegree,this._needsRotationScale)}finally{ep=null}}_registerHostedPart(){if(!this._hostCompound)return;let e=X.get(this._hostCompound);e||(e=[],X.set(this._hostCompound,e)),e.indexOf(this)===-1&&e.push(this)}_scanVisibleStaticParts(){let e=this._hostCompound;if(!e||typeof e.getPartVisibility!=`function`)return 0;let t=X.get(e),n=ep===e?e.partCount-1:e.partCount,r=0;this._host&&this._host.partIndex<n&&!(e.getPartVisibility(this._host.partIndex)>0)&&(r|=4);for(let i=0;i<n;i++){let n=!1;if(t){for(let e=0;e<t.length;e++)if(t[e]._host?.partIndex===i){n=!0;break}}!n&&e.getPartVisibility(i)>0&&(r|=e.getPartAntialiased(i)?2:1)}return r}_markAntialiased(e){this._antialiasedFiles.add(e),this._updateAntialiasing()}_unmarkAntialiased(e){this._antialiasedFiles.delete(e)&&this._updateAntialiasing()}_releaseAntialiasing(){if(this._materialObserver&&this._materialObserverTarget?.onMaterialChangedObservable.remove(this._materialObserver),this._materialObserver=null,this._materialObserverTarget=null,this._partCountUnsub?.(),this._partCountUnsub=null,this._partCountObserver=null,this._hostCompound){let e=X.get(this._hostCompound),t=e?e.indexOf(this):-1;e&&t!==-1&&e.splice(t,1)}this._antialiasedFiles.clear(),this._releaseAntialiasingVote()}_releaseAntialiasingVote(){let t=this._antialiasingMaterial;this._antialiasingMaterial=null;let n=t&&Y.get(t);t&&n&&(n.votes.delete(this),e._EvaluateAntialiasing(t,n),n.votes.size===0&&Y.delete(t))}static _EvaluateAntialiasing(e,t){let n=!1,r=!1,i=!1;for(let e of t.votes.values())n||=e.antialiased,r||=e.plain,i||=e.mixedAsAntialiased;let a=n&&(!r||i)?1:n&&r?2:0,o=a===1?df:a===2&&(e.kernelSize===df&&(t.kernel===null||t.kernelSet!==df)||t.kernel!==null&&t.kernelSet===I.KernelSize)?I.KernelSize:null,s=a===1||a!==2&&null;t.kernel!==null&&t.kernelSet!==o&&(e.kernelSize===t.kernelSet&&(e.kernelSize=t.kernel),t.kernel=null),t.compensation!==null&&t.compensationSet!==s&&(e.compensation===t.compensationSet&&(e.compensation=t.compensation),t.compensation=null),o!==null&&t.kernel===null&&e.kernelSize!==o&&(t.kernel=e.kernelSize,t.kernelSet=o,e.kernelSize=o),s!==null&&t.compensation===null&&e.compensation!==s&&(t.compensation=e.compensation,t.compensationSet=s,e.compensation=s)}_disposeAndReclaim(){let e=this._hostCompound,t=!!this._host&&!this._partReleasedByHost;this.dispose(),t&&e&&!e.isDisposed()&&e.compactAtlas()}_getEffectiveWorldMatrix(e){return this._host?this._host.proxy.computeWorldMatrix(e):this.computeWorldMatrix(e)}_getActiveLodCameras(){return(this._scene.activeCameras?.length?this._scene.activeCameras:this._scene.activeCamera?[this._scene.activeCamera]:[]).filter(e=>!!e)}evaluateOptimalLods(e=null){let t=e?[e]:this._getActiveLodCameras();if(t.length===0||this._leafNodes.length===0)return;let n=Math.max(0,this._metadata.lodLevels-1),r=this._lodBaseDistance,i=this._lodMultiplier,a=this._lodBehindPenalty,o=this._lodRangeMin,s=this._lodRangeMax,c=this._splatBudgetEnabled(),l=this._scene.getEngine().getRenderHeight()||1,u=this._scene.getEngine();this._getEffectiveWorldMatrix(!1).invertToRef(lp);let d=t.map(e=>{let t=u.getAspectRatio(e)||1,n=Math.tan(e.fov*.5);e.fovMode===T.FOVMODE_HORIZONTAL_FIXED&&(n/=t);let r=n*t,i=Math.min(n,r)/tp,o=l*(e.viewport?e.viewport.height:1),s=P.TransformCoordinatesToRef(e.globalPosition,lp,up),c={px:s.x,py:s.y,pz:s.z,fwx:0,fwy:0,fwz:0,fovScale:i,tanHalfV:n,pixelHeight:o};if(a>1){e.getDirectionToRef(tm,em);let t=P.TransformNormalToRef(em,lp,dp);t.normalize(),c.fwx=t.x,c.fwy=t.y,c.fwz=t.z}return c});for(let e of this._leafNodes){let t=e.bound.min,l=e.bound.max,u=(t[0]+l[0])*.5,f=(t[1]+l[1])*.5,p=(t[2]+l[2])*.5,m=l[0]-t[0],h=l[1]-t[1],g=l[2]-t[2],_=.5*Math.sqrt(m*m+h*h+g*g),v=1/0,y=0;for(let e of d){let o=e.px<t[0]?t[0]:e.px>l[0]?l[0]:e.px,s=e.py<t[1]?t[1]:e.py>l[1]?l[1]:e.py,d=e.pz<t[2]?t[2]:e.pz>l[2]?l[2]:e.pz,m=o-e.px,h=s-e.py,g=d-e.pz,b=Math.sqrt(m*m+h*h+g*g),x=b;if(a>1&&b>.01){let t=(e.fwx*m+e.fwy*h+e.fwz*g)/b;t<0&&(x=b*(1+-t*(a-1)))}let S=x*e.fovScale,C;if(n===0||S<r)C=0;else for(C=n;C>1&&S<r*i**(C-1);)C--;if(C<v&&(v=C),c){let t=u-e.px,n=f-e.py,r=p-e.pz,i=Math.sqrt(t*t+n*n+r*r),a=_*e.pixelHeight/(Math.max(i,1e-4)*e.tanHalfV);a>y&&(y=a)}}v<o?v=o:v>s&&(v=s),this._frustumCulling&&e.inFrustum===!1&&(v=s),e.optimalLod=v,c&&(e.pixelSize=y)}}_displayedLodLevel(e){return this._debugLodSource===`optimal`?e.optimalLod??e.activeLod??0:e.activeLod??0}_refreshDebugDisplay(){this._debugLodSource===`optimal`&&this.evaluateOptimalLods(),this._buildDebugMesh();let e=this._debugDisplay;e&&!this._debugObserver?this._debugObserver=this._scene.onBeforeRenderObservable.add(()=>this._onDebugFrame()):!e&&this._debugObserver&&(this._scene.onBeforeRenderObservable.remove(this._debugObserver),this._debugObserver=null)}_onDebugFrame(){this._debugLodSource===`optimal`&&this.evaluateOptimalLods(),this._computeDebugSignature()!==this._debugSignature&&this._updateDebugColors()}_buildDebugMesh(){this._debugMesh&&=(this._debugMesh.dispose(),null),this._debugColorData=null;let e=[],t=[];for(let n of this._leafNodes){let r=im[this._displayedLodLevel(n)%im.length],i=n.bound.min,a=n.bound.max,o=[new P(i[0],i[1],i[2]),new P(a[0],i[1],i[2]),new P(a[0],a[1],i[2]),new P(i[0],a[1],i[2]),new P(i[0],i[1],a[2]),new P(a[0],i[1],a[2]),new P(a[0],a[1],a[2]),new P(i[0],a[1],a[2])];for(let n of nm)e.push([o[n[0]],o[n[1]]]),t.push([r,r])}if(this._debugSignature=this._computeDebugSignature(),e.length===0)return;let n=y(this.name+`_lodDebug`,{lines:e,colors:t,updatable:!0,useVertexAlpha:!1},this._scene);n.parent=this,n.isPickable=!1,n.doNotSerialize=!0,n.reservedDataStore={hidden:!0},this._debugMesh=n,this._debugColorData=new Float32Array(this._leafNodes.length*rm*4)}_updateDebugColors(){if(!this._debugMesh||!this._debugColorData)return;let e=this._debugColorData,t=0;for(let n of this._leafNodes){let r=im[this._displayedLodLevel(n)%im.length];for(let n=0;n<rm;n++)e[t++]=r.r,e[t++]=r.g,e[t++]=r.b,e[t++]=r.a}this._debugMesh.updateVerticesData(u.ColorKind,e),this._debugSignature=this._computeDebugSignature()}_computeDebugSignature(){let e=0;for(let t of this._leafNodes)e=e*31+this._displayedLodLevel(t)|0;return e}_clearDebugDisplay(){this._debugObserver&&=(this._scene.onBeforeRenderObservable.remove(this._debugObserver),null),this._debugMesh&&=(this._debugMesh.dispose(),null),this._debugColorData=null,this._debugSignature=0}_collectLodEntries(e){if(e.children){for(let t of e.children)this._collectLodEntries(t);return}if(!e.lods)return;let t=e.bound?.min,n=e.bound?.max;if(!t||!n||t.length<3||n.length<3||!t.every(e=>Number.isFinite(e))||!n.every(e=>Number.isFinite(e)))return;let r=n[0]-t[0],a=n[1]-t[1],o=n[2]-t[2],s=Math.sqrt(r*r+a*a+o*o);if(!Number.isFinite(s)||s<=0)return;let c=Math.floor(Number(this._metadata.lodLevels)),l=Number.isFinite(c)&&c>0?c-1:0,u=[];for(let t of Object.keys(e.lods)){let n=Number(t),r=e.lods[t],a=r?Math.floor(Number(r.count)):NaN;if(Number.isInteger(n)&&String(n)===t&&n>=0&&n<=l&&r&&Number.isFinite(a)&&a>0){if(this._streamOptions.rangeResidency&&(!Number.isSafeInteger(r.file)||r.file<0||r.file>=this._metadata.filenames.length)){i.Warn(`GaussianSplattingStream: invalid LOD file index ${r.file}; skipping level ${n}.`);continue}r.count=a,u.push(n)}}if(u.length===0)return;u.sort((e,t)=>e-t);let d=[],f=1/0;for(let t of u){let n=e.lods[String(t)].count;n<=f&&(d.push(t),f=n)}e.availableLevels=d,e.baseLod=d[d.length-1],e.activeLod=void 0,e.lodCooldown=0,e.inFrustum=!0,e.cullBounds=new h(P.FromArray(t),P.FromArray(n)),this._leafNodes.push(e)}async _streamAllAsync(){let t=this._collectAllFileIds(),n=this._collectBaseFileIds();this._baseFileIds.clear();for(let e of n)this._baseFileIds.add(e);if(this._leafNodes.length>0&&n.length===0)throw Error(`GaussianSplattingStream: no valid coarse source files were referenced.`);let r=t.length>op&&n.length<t.length;r&&this._decodeSh&&(this._streamShDegree=Q,this._shTextureCount=ap);let a=r?n:t,s=await this._gatherCountsAsync(a);if(this._disposed)return;for(let e of n){let t=this._fileCounts.get(e);if(!this._fileMeta.has(e)||t===void 0||t<=0)throw Error(`GaussianSplattingStream: required coarse metadata for file ${e} is unavailable or invalid.`)}this._resolveMinimumResidentSplats(n,s),r||(this._resolveLod0SplatCount(),this._metadataReady=!0);let c=null;if(!r){c=1+s;for(let n of t){let t=this._fileCounts.get(n);t!==void 0&&t>0&&(c=e._SafeAddCounts(c,t,`stream capacity`))}}if(this._minimumResidentSplats<=1)throw Error(`GaussianSplattingStream: stream produced no splats.`);let l=0;for(let e of n)l=Math.max(l,this._fileCounts.get(e));let u=this._resolveResidentBudget(c,l);if(this._evictionEnabled=r||c!==null&&u<c,this._residency=new of(u,this._evictionCooldownFrames,e=>this._onFileEvicted(e)),this._residency.pin(np,1),s>0){let e=this._residency.allocate(Z,s);e===null?(i.Warn(`GaussianSplattingStream: environment does not fit the memory budget; skipping it.`),this._environmentFiles=null):this._environmentRange={offset:e,count:s}}if(this._hostCompound){let e=o.Compose(new P(1,-1,1),g.RotationYawPitchRoll(0,-Math.PI/2,0),P.ZeroReadOnly),t=this._reserveHostedPart(u,e);this._host=t,this._registerHostedPart(),this._positionBase=t.base,this._hostCompound.registerLodBudgetParticipant(this);let n=this._hostCompound,r=n.onPartRemovedObservable.add(e=>{!this._disposed&&this._host&&e===this._host.partIndex&&(this._partReleasedByHost=!0,this.dispose())});this._hostUnsubRemove=()=>n.onPartRemovedObservable.remove(r);let i=this._shTextureCount>0&&t.shMrtAtlas?{textureCount:this._shTextureCount,externalMrts:t.shMrtAtlas}:void 0,a=this._needsRotationScale&&t.rotMrtAtlas?{externalMrt:t.rotMrtAtlas}:void 0;this._workBuffer=new tf(this._scene,t.capacity,{mrt:t.mrtAtlas,width:t.atlasWidth,baseOffset:t.base},i,a),this._readbackCandidate=this._workBuffer.supportsAsyncCentersReadback,this._splatPositions=t.splatPositions,this._vertexCount=u;let s=this._workBuffer;this._unsubBeforeRebuild=t.onBeforeAtlasRebuild(()=>{s.backupRegion(),this._positionSnapshot=this._splatPositions?this._splatPositions.slice(this._positionBase*4,(this._positionBase+this._vertexCount)*4):null}),this._unsubAfterRebuild=t.onAfterAtlasRebuild(()=>{t.mrtAtlas&&s.rebindAtlas(t.mrtAtlas),s.rebindShAtlas(t.shMrtAtlas),s.rebindRotAtlas(t.rotMrtAtlas),this._positionBase=t.base,s.setBaseOffset(t.base),s.restoreRegion(),this._splatPositions=t.splatPositions,this._positionSnapshot&&this._splatPositions&&(this._splatPositions.set(this._positionSnapshot,this._positionBase*4),this._positionSnapshot=null)}),t.setActiveRanges([])}else{let e=this._shTextureCount>0?{textureCount:this._shTextureCount}:void 0,t=this._needsRotationScale?{}:void 0;this._workBuffer=new tf(this._scene,u,void 0,e,t),this._readbackCandidate=this._workBuffer.supportsAsyncCentersReadback;let n=new Float32Array(u*4),r=this._workBuffer.textures,i=e?this._workBuffer.shTextures:void 0,a=t?this._workBuffer.rotationTextures:void 0;this._setExternalWorkBuffer(r[0],r[1],r[2],r[3],n,u,i,this._streamShDegree,a),this.setSplatIndexRanges([]),this.setEnabled(!0)}if(!(this._host&&this._workBuffer&&(await this._waitForCanBackupAsync(this._workBuffer),this._disposed))){this._environmentRange&&this._environmentFiles&&await this._decodeEnvironmentAsync(),this._environmentFiles=null;for(let e of n){if(this._disposed)return;if(!await this._decodeFileAsync(e))throw Error(`GaussianSplattingStream: required coarse file ${e} failed to decode.`)}if(!this._disposed){for(let e of this._leafNodes)if(e.activeLod!==e.baseLod||e.activeFile===void 0)throw Error(`GaussianSplattingStream: the complete coarse layer could not be activated.`);if(this._baseLayerReady=!0,this._resolvePartReady(),r){let e=t.filter(e=>!this._baseFileIds.has(e));if(await this._gatherCountsAsync(e,!1),this._resolveLod0SplatCount(),this._metadataReady=!0,this._disposed)return}this._lodObserver||=this._scene.onBeforeRenderObservable.add(()=>this._onLodFrame())}}}async _waitForCanBackupAsync(e){for(let t=0;t<600&&!this._disposed;t++){if(e.canBackup)return;await new Promise(e=>this._scene.onBeforeRenderObservable.addOnce(()=>e()))}!this._disposed&&!e.canBackup&&i.Warn(`GaussianSplattingStream: backup/restore copy shaders did not compile in time; a grow/compaction before they are ready may drop streamed data.`)}_resolveResidentBudget(t=null,n=0){let r=this._maxResidentSplats>0||this._memoryBudgetMb>0,a=this._maxResidentSplats>0?this._maxResidentSplats:1/0,o=this._bytesPerResidentSplat();if(this._memoryBudgetMb>0){let e=Math.floor(this._memoryBudgetMb*1024*1024/o);a=Math.min(a,e)}if(!r&&t!==null)a=t;else if(r)a<this._minimumResidentSplats&&i.Warn(`GaussianSplattingStream: the requested initial residency (${a} splats) is below the complete coarse minimum (${this._minimumResidentSplats}); using the minimum.`);else{let t=this._scene.getEngine().hostInformation?.isMobile?cp:sp,r=Math.floor(t*1024*1024/o),i=Math.max(0,Math.floor(n)),s=e._SafeAddCounts(this._minimumResidentSplats,i,`automatic resident capacity`);a=Math.max(r,s)}if(a=Math.max(this._minimumResidentSplats,Math.floor(a)),t!==null&&(a=Math.min(a,t)),t!==null||this._minimumResidentSplats>0){let e=Math.floor(this._scene.getEngine().getCaps().maxTextureSize),t=e*e;if(!Number.isSafeInteger(t)||this._minimumResidentSplats>t||(a>t&&(a=t),a<this._minimumResidentSplats))throw Error(`GaussianSplattingStream: minimum resident splat count ${this._minimumResidentSplats} exceeds the device texture capacity ${t}.`)}if(!Number.isSafeInteger(a)||a<this._minimumResidentSplats||a<1)throw Error(`GaussianSplattingStream: resolved resident capacity is invalid.`);return this._residentBudget=a,a}_bytesPerResidentSplat(){let e=this._scene.getEngine().getCaps(),t=ef(e,0,!1);return rp+(Math.max(ip,t)+(ef(e,this._shTextureCount,this._needsRotationScale)-t))}_collectAllFileIds(){let e=new Set;for(let t of this._leafNodes)for(let n of t.availableLevels){let r=t.lods[String(n)];r&&e.add(r.file)}return Array.from(e).sort((e,t)=>e-t)}_collectBaseFileIds(){let e=new Set;for(let t of this._leafNodes){let n=t.lods?.[String(t.baseLod)];n&&e.add(n.file)}return Array.from(e).sort((e,t)=>e-t)}_resolveMinimumResidentSplats(t,n){let r=e._SafeAddCounts(1,Math.max(0,Math.floor(n)),`minimum resident splats`);for(let n of t){let t=this._fileCounts.get(n);if(t===void 0||!Number.isSafeInteger(t)||t<=0)throw Error(`GaussianSplattingStream: required coarse metadata for file ${n} is unavailable or invalid.`);r=e._SafeAddCounts(r,t,`minimum resident splats`)}this._minimumResidentSplats=r}_resolveLod0SplatCount(){let e=0,t=!1;for(let n of this._leafNodes){if(n.availableLevels?.[0]!==0)continue;let r=n.lods?.[`0`];if(!r||(t=!0,!this._fileCounts.has(r.file)||!this._fileMeta.has(r.file))||(e+=r.count,!Number.isSafeInteger(e))){this._lod0SplatCount=Object.freeze({status:`unavailable`});return}}this._lod0SplatCount=Object.freeze(t?{status:`available`,count:e}:{status:`unavailable`})}async _gatherCountsAsync(t,n=!0){let r=0,a=0,o=0,s=t=>{let n=e._GetShInfo(t);n.degree>a&&(a=n.degree),n.coeffs>o&&(o=n.coeffs)};if(n&&this._metadata.environment)try{let t=this._rootUrl+this._metadata.environment,n=await this._downloadManager.loadFileAsync(t),i=await this._unzipAsync(new Uint8Array(n)),a=i.get(`meta.json`);if(a){let t=JSON.parse(new TextDecoder().decode(a));W(t,w(t)),r=e._GetSplatCount(t),s(t),this._environmentFiles=i}}catch(e){i.Warn(`GaussianSplattingStream: failed to load environment: `+(e?.message??e))}await Promise.all(t.map(async t=>{let n=this._metadata.filenames[t];if(!n)i.Warn(`GaussianSplattingStream: missing filename for file index ${t}.`);else try{let r=this._rootUrl+n,i=r.substring(0,r.lastIndexOf(`/`)+1),a=await this._downloadManager.loadFileAsync(r),o=JSON.parse(new TextDecoder().decode(new Uint8Array(a)));W(o,w(o)),this._fileCounts.set(t,e._GetSplatCount(o)),this._fileMeta.set(t,{sogData:o,subRootUrl:i})}catch(e){i.Warn(`GaussianSplattingStream: failed to load metadata for ${n}: ${e?.message??e}`)}}));for(let{sogData:e}of this._fileMeta.values())s(e);return this._decodeSh&&a>0&&o>0&&(this._streamShDegree=Math.max(this._streamShDegree,a),this._shTextureCount=Math.max(this._shTextureCount,Math.ceil(o*3/16))),this._streamOptions.rangeResidency&&this._initializeResidencyPages(t),r}_initializeResidencyPages(e){let t=new Set(e),n=[];for(let e of this._leafNodes)for(let r of e.availableLevels){let i=e.lods[String(r)];t.has(i.file)&&n.push(i)}let{pages:r,invalidFiles:a}=function(e,t,n,r,i){if(!Number.isSafeInteger(r)||r<0||!Number.isSafeInteger(i)||i<r)throw RangeError(`Invalid residency page ID range.`);let a=new Map,o=new Set,s=[],c=new Set;for(let i of e){if(c.has(i))continue;c.add(i);let e=i.file;if(!Number.isSafeInteger(e)||e<0||e>=r){o.has(e)||(o.add(e),s.push(e));continue}if(n.has(e))continue;let l=t.get(e);if(l===void 0)continue;if(!Number.isSafeInteger(l)||l<0||!Number.isSafeInteger(i.offset)||i.offset<0||!Number.isSafeInteger(i.count)||i.count<0||i.offset+i.count>l){o.has(e)||(o.add(e),s.push(e));continue}if(i.count===0)continue;let u=a.get(e);u||(u=[],a.set(e,u)),u.push(i)}let l=[];for(let[e,t]of a){if(o.has(e))continue;t.sort((e,t)=>e.offset-t.offset||e.count-t.count);let n;for(let r of t)if(n&&r.offset<n.source.offset+n.source.count)n.source={file:e,offset:n.source.offset,count:Math.max(n.source.offset+n.source.count,r.offset+r.count)-n.source.offset},n.entries.push(r);else{let t=i+l.length;if(!Number.isSafeInteger(t))throw RangeError(`Residency page ID overflow.`);n={id:t,source:{file:e,offset:r.offset,count:r.count},entries:[r]},l.push(n)}}return{pages:l,invalidFiles:s}}(n,this._fileCounts,this._baseFileIds,this._metadata.filenames.length,this._nextPageId);for(let e of a)i.Warn(`GaussianSplattingStream: invalid LOD interval in file ${e}; keeping it as one resident file.`);for(let e of r){let t=this._fileMeta.get(e.source.file);this._fileMeta.set(e.id,t),this._fileCounts.set(e.id,e.source.count);let n=Object.freeze({...e.source});this._residencyPages.set(e.id,n);let r=this._resolveSplitPack(e.id,n,t.sogData);r&&this._splitPacks.set(e.id,r);for(let t of e.entries)t.file=e.id,t.offset-=e.source.offset}this._nextPageId+=r.length,r.length&&(this._forceLodUpdate=!0)}_resolveSplitPack(t,n,r){let a=this._streamOptions.rangePack;if(!a)return null;try{let o=a(n,r);if(!o)return null;try{W(o.sogData,w(o.sogData))}catch(e){return i.Warn(`GaussianSplattingStream: split pack for page ${t} is unusable (${e?.message??e}); using the source pack.`),null}return e._GetSplatCount(o.sogData)===n.count?o:(i.Warn(`GaussianSplattingStream: split pack for page ${t} does not hold ${n.count} splats; using the source pack.`),null)}catch(e){return i.Warn(`GaussianSplattingStream: rangePack failed for page ${t}: ${e?.message??e}; using the source pack.`),null}}async _loadPrefetchedPackAsync(t,n){let r=t.sogData,i=new Set([...r.means?.files??[],...r.scales?.files??[],...r.quats?.files??[],...r.sh0?.files??[],...r.shN?.files??[]]),a=new Map;if(await Promise.all(Array.from(i,async e=>{a.set(e,new Uint8Array(await this._downloadManager.loadFileAsync(t.subRootUrl+e,n)))})),this._disposed)return null;a.set(`meta.json`,new TextEncoder().encode(JSON.stringify(r)));let o=(await K(a,``,this._scene,!this._useGpuPositionReadback)).sogTextures;return o?this._disposed?(e._DisposePack(o),null):o:null}async _getRangeSourcePackAsync(t,n){if(this._rangeSourcePack?.file===t)return this._rangeSourcePackReuses++,this._rangeSourcePack.pack;this._disposeRangeSourcePack();let r=await this._loadPrefetchedPackAsync(n,t);return r?this._disposed?(e._DisposePack(r),null):(this._rangeSourcePackLoads++,this._rangeSourcePack={file:t,pack:r},r):null}_disposeRangeSourcePack(){this._rangeSourcePack&&=(e._DisposePack(this._rangeSourcePack.pack),null)}static _CloneLodMetadata(t){return{...t,tree:e._CloneLodNode(t.tree)}}static _CloneLodNode(t){let n={};if(t.bound&&(n.bound={min:Array.isArray(t.bound.min)?t.bound.min.slice():t.bound.min,max:Array.isArray(t.bound.max)?t.bound.max.slice():t.bound.max}),Array.isArray(t.children)&&(n.children=t.children.map(t=>e._CloneLodNode(t))),t.lods){n.lods={};for(let e of Object.keys(t.lods)){let r=t.lods[e];n.lods[e]=r&&typeof r==`object`?{...r}:r}}return n}_enqueueDecode(e){this._decodedFiles.has(e)||this._loadingFiles.has(e)||!this._fileMeta.has(e)||this._decodeQueue.indexOf(e)===-1&&this._decodeQueue.push(e)}_pumpDecodeQueue(){let e=0;for(;this._decodeQueue.length>0&&e<this._maxDecodesPerFrame;){let t=this._decodeQueue.shift();this._decodedFiles.has(t)||this._loadingFiles.has(t)||(e++,this._decodeFileAsync(t).catch(e=>{i.Warn(`GaussianSplattingStream: decode failed: `+(e?.message??e))}))}}_applyPositions(e,t,n){this._splatPositions.set(e,(this._positionBase+t)*4),this._updateBounds(e,n),this._sinkPostPositionsRange(t,n)}_sinkSetActiveRanges(e){this._host?this._host.setActiveRanges(e):this.setSplatIndexRanges(e)}_sinkPostPositionsRange(e,t){this._host?this._host.postPositionsRange(e,t):this._postWorkerPositionsRange(e,t)}_sinkNotifyDataChanged(){this._host?this._host.notifyDataChanged():this._notifyWorkerNewData()}get _sinkIsDepthSortSettled(){return this._host?this._host.isDepthSortSettled:this._isDepthSortSettled}async _probeReadbackAsync(e,t,n){if(this._readbackProbed=!0,!this._workBuffer)return;let r=Math.min(t,1024),a=!1;try{let t=await this._workBuffer.readCentersRangeAsync(e,r);if(this._disposed)return;if(t&&t.length>=r*4){a=!0;for(let e=0;e<r&&a;e++)for(let r=0;r<3;r++){let i=t[e*4+r],o=n[e*4+r];if(Math.abs(i-o)>.01*(1+Math.abs(o))){a=!1;break}}}}catch{a=!1}this._useGpuPositionReadback=a,i.Log(a?`GaussianSplattingStream: GPU position readback validated; streamed LOD positions are read back from the GPU.`:`GaussianSplattingStream: GPU position readback unavailable; decoding LOD positions on the CPU.`)}async _applyDecodedPositionsAsync(e,t,n,r=0){if(this._useGpuPositionReadback&&this._workBuffer){let e=await this._workBuffer.readCentersRangeAsync(t,n);if(this._disposed)return!1;if(e&&this._splatPositions)return this._applyPositions(e,t,n),!0}let i=e.positions.length>=(r+n)*4?e.positions.subarray(r*4,(r+n)*4):null;return!i||!this._splatPositions?!1:(this._applyPositions(i,t,n),!this._readbackProbed&&this._readbackCandidate&&await this._probeReadbackAsync(t,n,i),!0)}async _decodeEnvironmentAsync(){if(!this._environmentRange||!this._environmentFiles||!this._workBuffer)return;let t=this._environmentRange,n=!1;try{let r=await K(this._environmentFiles,``,this._scene,!this._useGpuPositionReadback,this._downloadManager),a=r.sogTextures;if(!a){i.Warn(`GaussianSplattingStream: environment decoding produced no texture data.`);return}try{if(this._disposed||!this._workBuffer||(await this._workBuffer.decodeAsync(a,t.offset),this._disposed))return;let e=await this._applyDecodedPositionsAsync(a,t.offset,t.count);if(this._disposed)return;if(!e){i.Warn(`GaussianSplattingStream: decoded positions could not be applied for the environment.`);return}if(this._residency?.pin(Z,t.count)!==t.offset)throw Error(`GaussianSplattingStream: decoded environment could not be pinned.`);n=!0,r.trainedWithAntialiasing&&this._markAntialiased(Z),this._refreshActiveRanges()}finally{e._DisposePack(a)}}catch(e){i.Warn(`GaussianSplattingStream: failed to decode environment: `+(e?.message??e))}finally{n||(this._residency?.free(Z),this._environmentRange=null)}}async _decodeFileAsync(t){if(this._decodedFiles.has(t))return!0;if(this._loadingFiles.has(t)||!this._residency)return!1;let n=this._fileMeta.get(t),r=this._fileCounts.get(t);if(!n||r===void 0)return!1;this._loadingFiles.add(t),this._cancelledDecodes.delete(t);let a=!1,o=this._residencyPages.get(t),s=this._splitPacks.get(t),c=null;try{let l,u=!0;if(s)l=await this._loadPrefetchedPackAsync(s,t);else if(o){if(c=await this._acquireDecodeGateAsync(),this._disposed||this._cancelledDecodes.has(t))return!1;l=await this._getRangeSourcePackAsync(o.file,n),u=!1,l&&(this._activeRangeSource=o.file)}else l=(await K(n.sogData,n.subRootUrl,this._scene,!this._useGpuPositionReadback,this._downloadManager,t)).sogTextures??null;if(!l)return!1;s&&this._rangeSplitPackLoads++;let d=o&&!s?o.offset:0;c??=await this._acquireDecodeGateAsync();try{if(this._disposed||!this._workBuffer||this._cancelledDecodes.has(t))return!1;let e=this._residency;if(!e)return!1;let c=e.allocate(t,r);if(c===null&&(c=await this._relayoutAndAllocateAsync(t,r)),c===null)return this._cancelledDecodes.has(t)||i.Warn(`GaussianSplattingStream: resident memory budget full; skipping LOD file ${t}.`),!1;if(a=!0,this._disposed||!this._workBuffer||this._cancelledDecodes.has(t)||(o?await this._workBuffer.decodeAsync(l,c,d,r):await this._workBuffer.decodeAsync(l,c),this._disposed||this._cancelledDecodes.has(t)))return!1;let u=await this._applyDecodedPositionsAsync(l,c,r,d);if(this._disposed||this._cancelledDecodes.has(t))return!1;if(!u)return i.Warn(`GaussianSplattingStream: decoded positions could not be applied for LOD file ${t}.`),!1;if(this._baseFileIds.has(t)&&e.pin(t,r)!==c)throw Error(`GaussianSplattingStream: required coarse file ${t} could not be pinned.`);return this._decodedFiles.add(t),(s?.sogData??n.sogData).model===`antialiased`&&this._markAntialiased(t),this._applyDesiredLods()&&this._refreshActiveRanges(),!0}finally{u&&e._DisposePack(l)}}catch(e){if(!this._cancelledDecodes.has(t))throw e;return!1}finally{o&&!s&&c&&(this._activeRangeSource=null),c?.(),a&&!this._decodedFiles.has(t)&&this._residency?.free(t);let e=this._cancelledDecodes.has(t);this._loadingFiles.delete(t),this._cancelledDecodes.delete(t),e&&!this._disposed&&(this._fileRefs.get(t)??0)>0&&this._enqueueDecode(t)}}async _acquireDecodeGateAsync(){let e=this._decodeGate,t;return this._decodeGate=new Promise(e=>{t=e}),await e,t}async _relayoutAndAllocateAsync(e,t){return!this._residency||!this._workBuffer||this._residency.freeSize<t?null:await new Promise(n=>{let r=()=>{this._disposed||!this._residency||!this._workBuffer||this._cancelledDecodes.has(e)?n(null):this._workBuffer.isRelayoutReady()?(this._performRelayout(),n(this._residency.allocate(e,t))):this._scene.onBeforeRenderObservable.addOnce(r)};this._scene.onBeforeRenderObservable.addOnce(r)})}_performRelayout(){if(!this._residency||!this._workBuffer||!this._splatPositions)return;let e=this._relayoutOldOffsets;e.clear();for(let t of this._residency.getResidentBlocks())e.set(t.file,t.offset);if(this._residency.compact().length===0)return;let t=this._residency.capacity;this._relayoutSrcIndex&&this._relayoutSrcIndex.length===t||(this._relayoutSrcIndex=new Float32Array(t));let n=this._relayoutSrcIndex;n.fill(-1);let r=this._residency.getResidentBlocks();for(let t of r){let r=e.get(t.file);for(let e=0;e<t.count;e++)n[t.offset+e]=r+e}this._workBuffer.relayoutSync(n);let i=this._splatPositions,a=this._positionBase;r.sort((e,t)=>e.offset-t.offset);for(let t of r){let n=e.get(t.file);n!==t.offset&&i.copyWithin((a+t.offset)*4,(a+n)*4,(a+n+t.count)*4)}if(this._environmentRange){let e=this._residency.offset(Z);e!==void 0&&(this._environmentRange.offset=e)}this._sinkNotifyDataChanged(),this._refreshActiveRanges()}_onFileEvicted(e){this._decodedFiles.delete(e),this._unmarkAntialiased(e)}_cappedLevelForNode(e,t){let n=e.availableLevels,r=this._maxDetailLod,i=-1,a=1/0;for(let e of n){if(e<r)continue;let n=Math.abs(e-t);n<a&&(i=e,a=n)}return i<0?e.baseLod:i}_computeTargetLevels(){let e=this._effectiveSplatBudget();if(e<=0){for(let e of this._leafNodes){let t=e.optimalLod??e.baseLod;e.targetLevel=this._cappedLevelForNode(e,t)}return}let t=Math.max(0,e-this._environmentSplatCount());this._convergePixelThreshold(t);let n=this._lodPixelThreshold;for(let e of this._leafNodes)e.targetLevel=this._budgetedLevel(e,n)}_environmentSplatCount(){let e=this._environmentRange?Math.floor(Number(this._environmentRange.count)):0;return Number.isFinite(e)&&e>0?e:0}_budgetedLevel(e,t){let n=e.optimalLod??e.baseLod,r=e.pixelSize??0,i=0;return r>0&&t>r&&(i=Math.max(0,Math.round(Math.log(t/r)/Math.log(this._lodMultiplier)))),this._cappedLevelForNode(e,n+i)}_countAtLevel(e,t){let n=e.lods[String(t)];return n?n.count:0}_totalSplatsAtThreshold(e){let t=0;for(let n of this._leafNodes)t+=this._countAtLevel(n,this._budgetedLevel(n,e));return t}_convergePixelThreshold(e){if(this._totalSplatsAtThreshold(1)<=e){this._lodPixelThreshold=1;return}let t=1;for(let e of this._leafNodes)e.pixelSize&&e.pixelSize>t&&(t=e.pixelSize);let n=Math.min(32,Math.max(1,this._metadata.lodLevels)),r=t*this._lodMultiplier**+(n+1);if(this._totalSplatsAtThreshold(r)>e){this._lodPixelThreshold=r;return}let i=1,a=r;for(let t=0;t<40&&a-i>.001*a;t++){let t=.5*(i+a);this._totalSplatsAtThreshold(t)<=e?a=t:i=t}this._lodPixelThreshold=a}_residentLevelAtLeast(e,t){for(let n of e.availableLevels)if(n>=t&&this._decodedFiles.has(e.lods[String(n)].file))return n;return null}_applyDesiredLods(){let e=!1;for(let t of this._leafNodes){let n=t.targetLevel??t.baseLod,r;if(this._splatBudgetEnabled()&&t.activeLod!==void 0&&t.activeLod<n){let r=this._residentLevelAtLeast(t,n);r!==null&&r!==t.activeLod&&(this._switchActiveFile(t,t.lods[String(r)].file),t.activeLod=r,t.lodCooldown=this._lodCooldownFrames,e=!0)}if(!(t.lodCooldown&&t.lodCooldown>0)){if(n!==t.activeLod){let i=t.lods[String(n)];i&&(this._decodedFiles.has(i.file)?(this._switchActiveFile(t,i.file),t.activeLod=n,t.lodCooldown=this._lodCooldownFrames,e=!0):r=i.file)}t.pendingFile!==r&&(t.pendingFile!==void 0&&this._releaseFileRef(t.pendingFile),r!==void 0&&this._acquirePendingFile(r),t.pendingFile=r)}}return e}_switchActiveFile(e,t){e.activeFile!==t&&(e.activeFile!==void 0&&this._releaseFileRef(e.activeFile),this._acquireFileRef(t),e.activeFile=t)}_acquireFileRef(e){let t=(this._fileRefs.get(e)??0)+1;this._fileRefs.set(e,t),t===1&&this._residency?.cancelEviction(e)}_acquirePendingFile(e){this._acquireFileRef(e),this._enqueueDecode(e)}_releaseFileRef(e){let t=(this._fileRefs.get(e)??0)-1;if(t>0){this._fileRefs.set(e,t);return}if(this._fileRefs.delete(e),this._decodedFiles.has(e)){this._evictionEnabled&&this._residency?.scheduleEviction(e);return}let n=this._decodeQueue.indexOf(e);if(n!==-1&&this._decodeQueue.splice(n,1),this._loadingFiles.has(e)){let t=this._residencyPages.get(e);if(t){let n=!1;for(let e of this._decodeQueue)if(!this._splitPacks.has(e)&&this._residencyPages.get(e)?.file===t.file){n=!0;break}this.cancelRangeLoads([e],n?[t.file]:[])}else this._cancelledDecodes.add(e),this._downloadManager.cancelGroup(e)}else if(n!==-1){let t=this._residencyPages.get(e);if(t&&!this._splitPacks.has(e)){let e=!1,n=!1;for(let r of this._loadingFiles)if(!(this._splitPacks.has(r)||this._residencyPages.get(r)?.file!==t.file)){if(this._cancelledDecodes.has(r))n=!0;else{e=!0;break}}if(n&&!e){for(let n of this._decodeQueue)if(!this._splitPacks.has(n)&&this._residencyPages.get(n)?.file===t.file){e=!0;break}e||this._downloadManager.cancelGroup(t.file)}}}}_onLodFrame(){if(this._disposed||!this._baseLayerReady)return;if(this._hostCompound&&this._scanVisibleStaticParts()!==this._staticPartState&&this._updateAntialiasing(),this._rangeSourcePack){let e=this._rangeSourcePack.file,t=this._activeRangeSource===e;if(!t){for(let n of this._loadingFiles)if(!this._cancelledDecodes.has(n)&&!this._splitPacks.has(n)&&this._residencyPages.get(n)?.file===e){t=!0;break}}if(!t){for(let n of this._decodeQueue)if(!this._splitPacks.has(n)&&this._residencyPages.get(n)?.file===e){t=!0;break}}t||this._disposeRangeSourcePack()}let e=!1;for(let t of this._leafNodes)t.lodCooldown&&t.lodCooldown>0&&(t.lodCooldown--,t.lodCooldown===0&&t.targetLevel!==void 0&&t.targetLevel!==t.activeLod&&(e=!0));this._evictionEnabled&&this._residency?.tick(),this._pumpDecodeQueue();let t=this._updateNodeFrustum(),n=this._forceLodUpdate||t||e;if(!n&&++this._framesSinceLodUpdate>=this._lodUpdateInterval){let e=this._getActiveLodCameras(),t=this._lodUpdateDistance;if(e.length!==this._lastLodCamPositions.length||this._computeLodSignature(e)!==this._lastLodSignature)n=!0;else for(let r=0;r<e.length;r++)if(P.DistanceSquared(e[r].globalPosition,this._lastLodCamPositions[r])>=t*t){n=!0;break}}if(n){this._forceLodUpdate=!1,this._framesSinceLodUpdate=0;let e=this._getActiveLodCameras();this._lastLodCamPositions.length=0;for(let t of e)this._lastLodCamPositions.push(t.globalPosition.clone());this._lastLodSignature=this._computeLodSignature(e),this.evaluateOptimalLods(),this._computeTargetLevels(),this._applyDesiredLods()&&this._refreshActiveRanges()}}_computeLodSignature(e){let t=this._scene.getEngine(),n=`${t.getRenderWidth()}x${t.getRenderHeight()}#${this._getEffectiveWorldMatrix(!1).updateFlag}`;for(let t of e){let e=t.viewport;n+=`|${t.uniqueId}:${t.fov}:${t.fovMode}:${e.x},${e.y},${e.width},${e.height}`}return n}_updateNodeFrustum(){let e=this._getActiveLodCameras(),t=!1;if(!this._frustumCulling||e.length===0){for(let e of this._leafNodes)e.inFrustum===!1&&(e.inFrustum=!0,t=!0);return t}let n=this._leafNodes,r=this._frustumScratch,i=this._getEffectiveWorldMatrix(!1);for(let e=0;e<n.length;e++)r[e]=!1;for(let t of e){t.getViewMatrix().multiplyToRef(t.getProjectionMatrix(),this._cullCameraViewProj),i.multiplyToRef(this._cullCameraViewProj,this._cullViewProj),ie.GetPlanesToRef(this._cullViewProj,this._frustumPlanes);let e=!0;for(let t of this._frustumPlanes)if(!Number.isFinite(t.normal.x)||!Number.isFinite(t.normal.y)||!Number.isFinite(t.normal.z)||!Number.isFinite(t.d)||t.normal.lengthSquared()===0){e=!1;break}if(e)for(let e=0;e<n.length;e++)!r[e]&&n[e].cullBounds.isInFrustum(this._frustumPlanes)&&(r[e]=!0);else for(let e=0;e<n.length;e++)r[e]=!0}for(let e=0;e<n.length;e++)r[e]!==n[e].inFrustum&&(n[e].inFrustum=r[e],t=!0);return t}static _NormalizeResidentLimit(e,t,n){if(!Number.isFinite(e))throw RangeError(`GaussianSplattingStream: ${t} must be finite.`);if(e<=0)return 0;let r=n?Math.max(1,Math.floor(e)):e;if(r>2**53-1)throw RangeError(`GaussianSplattingStream: ${t} is outside the supported range.`);return r}static _SafeAddCounts(e,t,n){let r=e+t;if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(t)||t<0||!Number.isSafeInteger(r))throw Error(`GaussianSplattingStream: ${n} exceeds the supported integer range.`);return r}static _GetSplatCount(e){let t=e.count??(Array.isArray(e.means.shape)?e.means.shape[0]:0),n=Math.floor(Number(t));return Number.isFinite(n)&&n>0?n:0}static _GetShInfo(e){if(!e.shN)return{degree:0,coeffs:0};let t=0,n=e.shN.bands;if(typeof n==`number`&&Number.isFinite(n)&&n>0)t=Math.floor(n);else if(Array.isArray(e.shN.shape)&&Number.isFinite(e.shN.shape[1])&&e.shN.shape[1]>0){let n=Math.floor(e.shN.shape[1]/3);t=n>0?Math.round(Math.sqrt(n+1)-1):0}return t>0?(t>Q&&(i.Warn(`GaussianSplattingStream: SH degree ${t} exceeds the maximum supported (${Q}); clamping.`),t=Q),{degree:t,coeffs:(t+1)**2-1}):{degree:0,coeffs:0}}static _DisposePack(e){e.meansTextureL.dispose(),e.meansTextureU.dispose(),e.scalesTexture.dispose(),e.quatsTexture.dispose(),e.sh0Texture.dispose(),e.shCentroidsTexture?.dispose(),e.shLabelsTexture?.dispose(),e.codebookTexture?.dispose()}_updateBounds(e,t){let n=this._boundsMin,r=this._boundsMax;for(let i=0;i<t;i++){let t=e[i*4+0],a=e[i*4+1],o=e[i*4+2];n.minimizeInPlaceFromFloats(t,a,o),r.maximizeInPlaceFromFloats(t,a,o)}this._host?this._host.expandBounds(n,r):this.setBoundingInfo(new h(n,r))}_refreshActiveRanges(){let t=[],n=new Set;this._environmentRange&&(t.push({offset:this._environmentRange.offset,count:this._environmentRange.count}),n.add(Z));for(let e of this._leafNodes){if(e.activeLod===void 0)continue;let r=e.lods[String(e.activeLod)];if(!r)continue;let i=this._residency?.offset(r.file);i!==void 0&&(t.push({offset:i+r.offset,count:r.count}),n.add(r.file))}this._sinkSetActiveRanges(e._CoalesceRanges(t)),this._activeFileIds=n,this._updateAntialiasing()}static _CoalesceRanges(e){if(e.length<=1)return e;let t=e.slice().sort((e,t)=>e.offset-t.offset),n=[{offset:t[0].offset,count:t[0].count}];for(let e=1;e<t.length;e++){let r=n[n.length-1],i=t[e],a=r.offset+r.count;i.offset<=a?r.count=Math.max(a,i.offset+i.count)-r.offset:n.push({offset:i.offset,count:i.count})}return n}async _unzipAsync(e){let t=this._streamOptions.fflate;t||=(window.fflate===void 0&&await j.LoadScriptAsync(this._streamOptions.deflateURL??`https://unpkg.com/fflate/umd/index.js`),window.fflate);let n=t.unzipSync(e),r=new Map;for(let[e,t]of Object.entries(n))r.set(e,t);return r}};function am(e,t,n,r,i={}){return new $(t,n,r,e.getScene(),{...i,hostCompound:e})}async function om(e,t,n,r,i={}){let a=new $(t,n,r,e.getScene(),{...i,hostCompound:e});try{await a.whenPartReadyAsync()}catch(e){throw a.dispose(),e}let o=a.streamingPartProxy;if(!o)throw a.dispose(),Error(`GaussianSplattingStream: streaming part was not reserved.`);return o}function sm(e){if(e&&`kernelSize`in e&&`compensation`in e){let t=e;t.kernelSize=.1,t.compensation=!0}}var cm=class e{constructor(t={}){this.name=ls.name,this._assetContainer=null,this.extensions=ls.extensions,this._loadingOptions={...e._DefaultLoadingOptions,...t}}createPlugin(t){return new e(t[ls.name])}async importMeshAsync(e,t,n,r,i,a){let o=this._tryCreateLODStream(t,n,r);return o?{meshes:[o],particleSystems:[],skeletons:[],animationGroups:[],transformNodes:[],geometries:[],lights:[],spriteManagers:[]}:await this._parseAsync(e,t,n,r).then(e=>({meshes:e,particleSystems:[],skeletons:[],animationGroups:[],transformNodes:[],geometries:[],lights:[],spriteManagers:[]}))}_tryCreateLODStream(e,t,n){if(typeof t!=`string`)return null;let r;try{r=JSON.parse(t)}catch{return null}return $.IsLODMetadata(r)?e._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let t=new $(`GaussianSplattingStream`,r,n,e,{deflateURL:this._loadingOptions.deflateURL,fflate:this._loadingOptions.fflate});return t._parentContainer=this._assetContainer,t}):null}static _BuildPointCloud(e,t,n){return t.byteLength?e._executeWithBlockedEntityCollection(!!n,()=>{let r=new Uint8Array(t),i=new Float32Array(t),a=r.length/32,o=new Float32Array(a*3),s=new Float32Array(a*4);for(let e=0;e<a;e++)o[e*3+0]=i[8*e+0],o[e*3+1]=i[8*e+1],o[e*3+2]=i[8*e+2],s[e*4+0]=r[32*e+24+0]/255,s[e*4+1]=r[32*e+24+1]/255,s[e*4+2]=r[32*e+24+2]/255,s[e*4+3]=1;let c=new k(`PointCloud`,e);c._parentContainer=n;let l=new N;l.positions=o,l.colors=s,l.applyToMesh(c),c.geometry._parentContainer=n,n?.geometries.push(c.geometry);let u=new E(`point cloud material`,e);return u.emissiveColor=S.White(),u.disableLighting=!0,u.pointsCloud=!0,u.pointSize=1,u._parentContainer=n,n?.materials.push(u),c.material=u,c}):null}static _BuildMesh(e,t){let n=new k(`PLYMesh`,e),r=new Uint8Array(t.data),i=new Float32Array(t.data),a=r.length/32,o=[],s=new N;for(let e=0;e<a;e++){let t=i[8*e+0],n=i[8*e+1],r=i[8*e+2];o.push(t,n,r)}if(t.hasVertexColors){let e=new Float32Array(a*4);for(let t=0;t<a;t++){let n=r[32*t+24+0]/255,i=r[32*t+24+1]/255,a=r[32*t+24+2]/255;e[t*4+0]=n,e[t*4+1]=i,e[t*4+2]=a,e[t*4+3]=1}s.colors=e}return s.positions=o,s.indices=t.faces,s.applyToMesh(n),n}async _unzipWithFFlateAsync(e){let t=this._loadingOptions.fflate;t||=(window.fflate===void 0&&await j.LoadScriptAsync(this._loadingOptions.deflateURL??`https://unpkg.com/fflate/umd/index.js`),window.fflate);let{unzipSync:n}=t,r=n(e),i=new Map;for(let[e,t]of Object.entries(r))i.set(e,t);return i}_parseAsync(t,n,r,a){let o=[],s=t=>{n._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let r=this._loadingOptions.gaussianSplattingMesh??new R(`GaussianSplatting`,null,n,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);r._parentContainer=this._assetContainer,o.push(r),t.trainedWithAntialiasing&&sm(r.material),t.sogTextures?r.setSogTextureData(t.sogTextures):r.updateData(t.data,t.sh,{flipY:!1,opacityScale:t.opacityScale},void 0,t.shDegree),r.opacityScale=t.opacityScale??1,r.scaling.y*=-1,r.computeWorldMatrix(!0),r.safeOrbitCameraLimits=e._ExtractSafeOrbitLimits(t)})},c=n.getEngine(),l=this._loadingOptions.useSogTextures;l&&!c.isWebGPU&&c.version<2&&(i.Warn(`SPLATFileLoader: useSogTextures requires WebGL2 or WebGPU. Falling back to CPU path.`),l=!1);let u=l?K:nu;if(typeof r==`string`){let e=JSON.parse(r);if(e&&e.means&&e.scales&&e.quats&&e.sh0)return new Promise((t,r)=>{u(e,a,n).then(e=>{s(e),t(o)}).catch(e=>{r(Error(`Failed to parse SOG data.`,{cause:e}))})})}let d=r instanceof ArrayBuffer?new Uint8Array(r):r;if(d[0]===80&&d[1]===75)return new Promise((e,t)=>{this._unzipWithFFlateAsync(d).then(r=>{u(r,a,n).then(t=>{s(t),e(o)}).catch(e=>{t(Error(`Failed to parse SOG zip data.`,{cause:e}))})})});let f=t=>{e._ConvertPLYToSplat(r).then(r=>{switch(r.mode){case 0:n._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let t=this._loadingOptions.gaussianSplattingMesh??new R(`GaussianSplatting`,null,n,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);switch(t._parentContainer=this._assetContainer,o.push(t),t.updateData(r.data,r.sh,{flipY:!1},void 0,r.shDegree),t.scaling.y*=-1,r.chirality===`RightHanded`&&(t.scaling.y*=-1),r.upAxis){case`X`:t.rotation=new P(0,0,Math.PI/2);break;case`Y`:t.rotation=new P(0,0,Math.PI);break;case`Z`:t.rotation=new P(-Math.PI/2,Math.PI,0)}t.computeWorldMatrix(!0),t.safeOrbitCameraLimits=e._ExtractSafeOrbitLimits(r)});break;case 1:{let t=e._BuildPointCloud(n,r.data,this._assetContainer);t&&o.push(t);break}case 2:n._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{if(r.faces)o.push(e._BuildMesh(n,r));else throw Error(`PLY mesh doesn't contain face informations.`)});break;default:throw Error(`Unsupported Splat mode`)}this.applyAutoCameraLimits(e._ExtractSafeOrbitLimits(r),n),t(o)})},p=d[0]===31&&d[1]===139,m=d[0]===78&&d[1]===71&&d[2]===83&&d[3]===80;if(!p&&!m)return new Promise(e=>{f(e)});let h=(t,r)=>{n._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let r=this._loadingOptions.gaussianSplattingMesh??new R(`GaussianSplatting`,null,n,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);t.trainedWithAntialiasing&&sm(r.material),r._parentContainer=this._assetContainer,o.push(r),r.updateData(t.data,t.sh,{flipY:!1},void 0,t.shDegree),this._loadingOptions.flipY||(r.scaling.y*=-1,r.computeWorldMatrix(!0));let i=e._ExtractSafeOrbitLimits(t);r.safeOrbitCameraLimits=i,this.applyAutoCameraLimits(i,n)}),r(o)};if(this._loadingOptions.spzLibraryUrl)return se(this._loadingOptions.spzLibraryUrl).then(e=>{let t=e.loadSpzFromBuffer(new Uint8Array(r),{to:e.CoordinateSystem.RUB});return le(t,n).then(e=>new Promise(t=>{h(e,t)}))});if(m)return Promise.reject(Error(`SPZ V4+ files (NGSP format) are not supported by the native fallback loader. Please provide a valid 'spzLibraryUrl' in the loading options to use the WASM-based SPZ library, or ensure WebAssembly is available in your environment.`));let g=new ReadableStream({start(e){e.enqueue(new Uint8Array(r)),e.close()}}),_=new DecompressionStream(`gzip`),v=g.pipeThrough(_);return new Promise(e=>{new Response(v).arrayBuffer().then(t=>{re(t,n,this._loadingOptions).then(t=>{h(t,e)})}).catch(()=>{f(e)})})}static _ExtractSafeOrbitLimits(e){return e.safeOrbitCameraRadiusMin===void 0&&e.safeOrbitCameraElevationMinMax===void 0?null:{radiusMin:e.safeOrbitCameraRadiusMin,elevationMinMax:e.safeOrbitCameraElevationMinMax}}applyAutoCameraLimits(e,t){if(!this._loadingOptions.disableAutoCameraLimits&&e&&t.activeCamera?.getClassName()===`ArcRotateCamera`){let n=t.activeCamera;e.elevationMinMax&&(n.lowerBetaLimit=Math.PI*.5-e.elevationMinMax[1],n.upperBetaLimit=Math.PI*.5-e.elevationMinMax[0]),e.radiusMin&&(n.lowerRadiusLimit=e.radiusMin)}}loadAssetContainerAsync(e,t,n){let r=new oe(e);return this._assetContainer=r,this.importMeshAsync(null,e,t,n).then(e=>{for(let t of e.meshes)r.meshes.push(t);return this._assetContainer=null,r}).catch(e=>{throw this._assetContainer=null,e})}loadAsync(e,t,n){return this.importMeshAsync(null,e,t,n).then(()=>{})}static _ConvertPLYToSplat(e){let t=new Uint8Array(e),n=new TextDecoder().decode(t.slice(0,10240)),r=n.indexOf(`end_header
`);if(r<0||!n)return new Promise(t=>{t({mode:0,data:e,rawSplat:!0})});let a=parseInt(/element vertex (\d+)\n/.exec(n)[1]),o=/element face (\d+)\n/.exec(n),s=0;o&&(s=parseInt(o[1]));let c=/element chunk (\d+)\n/.exec(n),l=0;c&&(l=parseInt(c[1]));let u=0,d=0,f={double:8,int:4,uint:4,float:4,short:2,ushort:2,uint16:2,uchar:1,list:0},p=1,m=[],h=[],g=n.slice(0,r).split(`
`),_={};for(let t of g)if(t.startsWith(`property `)){let[,n,r]=t.split(` `);if(p==1)h.push({name:r,type:n,offset:d}),d+=f[n];else if(p==0)m.push({name:r,type:n,offset:u}),u+=f[n];else if(p==2)m.push({name:r,type:n,offset:u});else if(p==3){let t=new DataView(e,d,f.float*2);_.safeOrbitCameraElevationMinMax=[t.getFloat32(0,!0),t.getFloat32(4,!0)]}else if(p==4)_.safeOrbitCameraRadiusMin=new DataView(e,d,f.float).getFloat32(0,!0);else if(p==5){let t=new DataView(e,d,f.uchar);r==`up_axis`?_.upAxis=t.getUint8(0)==0?`X`:t.getUint8(0)==1?`Y`:`Z`:r==`chirality`&&(_.chirality=t.getUint8(0)==0?`LeftHanded`:`RightHanded`)}f[n]||i.Warn(`Unsupported property type: ${n}.`)}else if(t.startsWith(`element `)){let[,e]=t.split(` `);e==`chunk`?p=1:e==`vertex`?p=0:e==`sh`?p=2:e==`safe_orbit_camera_elevation_min_max_radians`?p=3:e==`safe_orbit_camera_radius_min`?p=4:(e==`up_axis`||e==`chirality`)&&(p=5)}let v=u,y=d;return R.ConvertPLYWithSHToSplatAsync(e).then(async t=>{let n=new DataView(e,r+11),i=y*l+v*a,o=[];if(s)for(let e=0;e<s;e++){let e=n.getUint8(i);if(e==3){i+=1;for(let t=0;t<e;t++){let e=n.getUint32(i+(2-t)*4,!0);o.push(e)}i+=12}}if(l)return await new Promise(e=>{e({mode:0,data:t.buffer,sh:t.sh,shDegree:t.shDegree,faces:o,hasVertexColors:!1,compressed:!0,rawSplat:!1})});let c=0,u=0,d=[`x`,`y`,`z`,`scale_0`,`scale_1`,`scale_2`,`opacity`,`rot_0`,`rot_1`,`rot_2`,`rot_3`],f=[`red`,`green`,`blue`,`f_dc_0`,`f_dc_1`,`f_dc_2`];for(let e=0;e<m.length;e++){let t=m[e];d.includes(t.name)&&c++,f.includes(t.name)&&u++}let p=c==d.length&&u>=3,h=s?2:+!p;return await new Promise(e=>{e({..._,mode:h,data:t.buffer,sh:t.sh,shDegree:t.shDegree,faces:o,hasVertexColors:!!u,compressed:!1,rawSplat:!1})})})}};cm._DefaultLoadingOptions={keepInRam:!1,flipY:!1,needsRotationScaleTextures:!1,spzLibraryUrl:typeof WebAssembly==`object`?de:void 0};var lm=!1;function um(){lm||(lm=!0,D(new cm))}um();var dm=e({AddGaussianSplattingStreamPart:()=>am,AddGaussianSplattingStreamPartAsync:()=>om,GaussianSplattingStream:()=>$,RegisterSPLATFileLoader:()=>um,SPLATFileLoader:()=>cm});export{tn as a,it as c,ar as i,dr as n,ut as o,cr as r,st as s,dm as t};