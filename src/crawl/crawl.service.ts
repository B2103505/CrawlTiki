import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class CrawlService {
    private readonly logger = new Logger(CrawlService.name);

    async getTikiProducts(keyword: string, limit) {
        try {
            const url = `https://tiki.vn/api/v2/products`;
            const params = { q: keyword, limit, page: 1 };
            const headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                'Referer': `https://tiki.vn/search?q=${keyword}`,
                'Accept-Language': 'vi-VN,vi;q=0.9,en;q=0.8',
            };
            const res = await axios.get(url, { headers, params });
            const items = res.data.data.map((item: any) => ({
                sku: item.sku,
                name: item.name,
                price: item.price,
                price_original: item.original_price,
                discount: item.discount,
                discount_rate: item.discount_rate,
                rating_average: item.rating_average,
                sold: item.quantity_sold?.value ?? 0,
                image: item.thumbnail_url,

            }));
            this.logger.log(items);
            return items;
        } catch (err) {
            this.logger.error('Error crawling Tiki:', err.message);
            return [];
        }
    }

    async getTikiFlashSale(page , perPage ) {
        try {
            const baseUrl = 'https://api.tiki.vn/flashsale/v2/widget/deals/collection';
            const headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
                'Accept-Language': 'vi,fr-FR;q=0.9,fr;q=0.8,en-US;q=0.7,en;q=0.6',
                'Cookie': 'TOKENS={%22access_token%22:%22VAjoYEb7rtmHqTflUsSJRxZ4LkK1QMG8%22}; _trackity=a07aba46-2d3f-e84a-2114-71a44e72cf04; delivery_zone=Vk4wMzQwMjQwMTM=; _ga=GA1.1.689948517.1758942590; _gcl_au=1.1.44069820.1758942594; _fbp=fb.1.1758942595213.77788466097377503; _tt_enable_cookie=1; _ttp=01K64JC2BESYZ1G08V1SGS4GZ5_.tt.1; __iid=749; __su=0; tiki_client_id=689948517.1758942590; _hjSessionUser_522327=eyJpZCI6IjRkODRmZGQyLTY4OGMtNWI3Yi1iOGI1LTM5MTJiZTlhYzk5ZSIsImNyZWF0ZWQiOjE3NTg5NDI1OTQ4NjUsImV4aXN0aW5nIjp0cnVlfQ==; cto_bundle=bIQe-19WdTBEWk5ielh6SDlCWkpzYkpxMXUlMkZhUU5ydDlxV2RxUEJ6Zld1byUyQjFBMzRTNzVscWtON0xOTWhLQnNlTzc0SnpGa1NCYXFoZ1JTampPbFA0cm93MUljQzFQZzJkQWNtN3JjOERhb2daalElMkJPZW1JUUI0V1owcmxkSk1VSU11dWpHT1BpOTRZTVZZNFZTSGFJZmFRVlElM0QlM0Q; _ga_S9GLR1RQFJ=GS2.1.s1758957342$o2$g0$t1758957342$j60$l0$h0; amp_99d374=--B6mDRcDeSYyDcl54gDHY...1j650e2md.1j650e4j1.1m.25.3r; _hjSession_522327=eyJpZCI6IjE0Yjg4M2MwLTQ3NjUtNGM5NS04NTYwLTMwMGY3YjBiYzdlNiIsImMiOjE3NTg5NTczNDYwMTcsInMiOjAsInIiOjAsInNiIjowLCJzciI6MCwic2UiOjAsImZzIjowLCJzcCI6MH0=; __utm=source%3Daccesstrade%7Cmedium%3Dtiki-aff%7Ccampaign%3DAFF_NBR_ACT_UNK_TIKIVN-TNWGVSKG_ALL_VN_ALL_UNK_UNK_TAPX.b9c70e87-a6cf-4614-8d2f-52ad0f233df4_TAPU.7e816ab8-b482-4a28-bd38-1b2a6d1159b8; ttcsid=1758957346135::c5VzclyU9fFsUb3ZBctp.2.1758957346460.0; ttcsid_D031T03C77UFNM54TPR0=1758957346134::CoWTyIFPhpc-Zrvn4caB.2.1758957346460.0'

            };

            const filterRes = await axios.get(baseUrl, {
                headers,
                params: { page: 1, per_page: 1 },
            });

            const filters = filterRes.data?.filters;
            if (!filters) {
                this.logger.warn('Không lấy được filters flash sale');
                return [];
            }

            const activeTime = filters.times.values.find((v: any) => v.active);
            const bestTag = filters.tags.values.find((v: any) => v.query_value === 'best_deals');

            if (!activeTime || !bestTag) {
                this.logger.warn('Không tìm thấy time_id hoặc tag_id hợp lệ');
                return [];
            }

            const params = {
                page,
                per_page: perPage,
                [filters.times.query_name]: activeTime.query_value,
                [filters.tags.query_name]: bestTag.query_value,
            };

            const dealRes = await axios.get(baseUrl, { headers, params });
            const deals = dealRes.data?.data ?? [];

            const items = deals.map((deal: any) => ({
                sku: deal.product.sku,
                name: deal.product.name,
                price: deal.product.price,
                price_original: deal.product.original_price,
                discount: deal.product.discount,
                discount_rate: deal.discount_rate,
                rating_average: deal.product.rating_average,
                sold: deal.progress?.qty_ordered ?? 0,
                image: deal.product.thumbnail_url,
            }));

            this.logger.log(`FlashSale deals: ${items.length}`);
            return items;
        } catch (err) {
            this.logger.error('Error crawling Tiki flash sale:', err.message);
            return [];
        }
    }
}
