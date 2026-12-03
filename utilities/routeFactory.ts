import {Href, UnknownInputParams} from "expo-router";

const url = (href: string, params: UnknownInputParams): Href => {
    return { pathname: href, params: params}
};

export default url;
