import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import axios from "axios";

const TOKEN = process.env.META_ACCESS_TOKEN;
const AD_ACCOUNT_ID = process.env.META_AD_ACCOUNT_ID;
const BASE = "https://graph.facebook.com/v25.0";

const server = new McpServer({ name: "meta-ads", version: "1.0.0" });

server.tool("get_account_insights",{date_preset:z.string().optional().describe("e.g. last_7d, last_30d, last_90d")},async({date_preset="last_30d"})=>{const res=await axios.get(`${BASE}/${AD_ACCOUNT_ID}/insights`,{params:{access_token:TOKEN,date_preset,fields:"spend,impressions,clicks,ctr,cpc,cpm,reach,frequency"}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

server.tool("get_campaigns",{date_preset:z.string().optional().describe("e.g. last_7d, last_30d")},async({date_preset="last_7d"})=>{const res=await axios.get(`${BASE}/${AD_ACCOUNT_ID}/campaigns`,{params:{access_token:TOKEN,fields:`name,status,objective,daily_budget,lifetime_budget,insights.date_preset(${date_preset}){spend,impressions,clicks,ctr,cpc,reach}`}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

server.tool("get_adsets",{campaign_id:z.string().describe("Campaign ID from get_campaigns"),date_preset:z.string().optional()},async({campaign_id,date_preset="last_7d"})=>{const res=await axios.get(`${BASE}/${campaign_id}/adsets`,{params:{access_token:TOKEN,fields:`name,status,daily_budget,targeting,insights.date_preset(${date_preset}){spend,impressions,clicks,ctr,cpc,reach}`}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

server.tool("get_ads",{adset_id:z.string().describe("Ad Set ID from get_adsets"),date_preset:z.string().optional()},async({adset_id,date_preset="last_7d"})=>{const res=await axios.get(`${BASE}/${adset_id}/ads`,{params:{access_token:TOKEN,fields:`name,status,creative{name,title,body},insights.date_preset(${date_preset}){spend,impressions,clicks,ctr,cpc,reach}`}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

server.tool("get_age_breakdown",{date_preset:z.string().optional(),campaign_id:z.string().optional()},async({date_preset="last_30d",campaign_id})=>{const endpoint=campaign_id?`${BASE}/${campaign_id}/insights`:`${BASE}/${AD_ACCOUNT_ID}/insights`;const res=await axios.get(endpoint,{params:{access_token:TOKEN,date_preset,breakdowns:"age",fields:"age,spend,impressions,clicks,ctr,cpc,reach"}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

server.tool("get_gender_breakdown",{date_preset:z.string().optional(),campaign_id:z.string().optional()},async({date_preset="last_30d",campaign_id})=>{const endpoint=campaign_id?`${BASE}/${campaign_id}/insights`:`${BASE}/${AD_ACCOUNT_ID}/insights`;const res=await axios.get(endpoint,{params:{access_token:TOKEN,date_preset,breakdowns:"gender",fields:"gender,spend,impressions,clicks,ctr,cpc,reach"}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

server.tool("get_placement_breakdown",{date_preset:z.string().optional(),campaign_id:z.string().optional()},async({date_preset="last_30d",campaign_id})=>{const endpoint=campaign_id?`${BASE}/${campaign_id}/insights`:`${BASE}/${AD_ACCOUNT_ID}/insights`;const res=await axios.get(endpoint,{params:{access_token:TOKEN,date_preset,breakdowns:"publisher_platform,platform_position",fields:"publisher_platform,platform_position,spend,impressions,clicks,ctr,cpc,reach"}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

server.tool("get_device_breakdown",{date_preset:z.string().optional(),campaign_id:z.string().optional()},async({date_preset="last_30d",campaign_id})=>{const endpoint=campaign_id?`${BASE}/${campaign_id}/insights`:`${BASE}/${AD_ACCOUNT_ID}/insights`;const res=await axios.get(endpoint,{params:{access_token:TOKEN,date_preset,breakdowns:"device_platform",fields:"device_platform,spend,impressions,clicks,ctr,cpc,reach"}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

server.tool("get_insights_by_date",{since:z.string().describe("Start date YYYY-MM-DD"),until:z.string().describe("End date YYYY-MM-DD"),campaign_id:z.string().optional()},async({since,until,campaign_id})=>{const endpoint=campaign_id?`${BASE}/${campaign_id}/insights`:`${BASE}/${AD_ACCOUNT_ID}/insights`;const res=await axios.get(endpoint,{params:{access_token:TOKEN,time_range:JSON.stringify({since,until}),fields:"spend,impressions,clicks,ctr,cpc,cpm,reach,frequency"}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

server.tool("get_conversions",{date_preset:z.string().optional(),campaign_id:z.string().optional()},async({date_preset="last_30d",campaign_id})=>{const endpoint=campaign_id?`${BASE}/${campaign_id}/insights`:`${BASE}/${AD_ACCOUNT_ID}/insights`;const res=await axios.get(endpoint,{params:{access_token:TOKEN,date_preset,fields:"spend,actions,action_values,cost_per_action_type,conversions,cost_per_conversion"}});return{content:[{type:"text",text:JSON.stringify(res.data,null,2)}]}});

const transport = new StdioServerTransport();
await server.connect(transport);
